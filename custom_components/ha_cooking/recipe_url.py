"""Read public recipe pages without browser cookies or network access to the LAN."""

import asyncio
import ipaddress
import json
import socket
from html.parser import HTMLParser

import aiohttp
from yarl import URL

MAX_BYTES = 3_000_000


class ImportProblem(ValueError):
    """A message suitable for the editor."""


def public_socket(address):
    """Check the actual destination of each connection, including redirects."""
    family, kind, proto, _, endpoint = address
    ip = ipaddress.ip_address(endpoint[0])
    if isinstance(ip, ipaddress.IPv6Address):
        if ip.sixtofour or ip.teredo or ip in ipaddress.ip_network("64:ff9b::/96"):
            raise ImportProblem("Нужен публичный адрес сайта")
        ip = ip.ipv4_mapped or ip
    if not ip.is_global or ip.is_multicast or ip.is_reserved or ip.is_loopback:
        raise ImportProblem("Нужен публичный адрес сайта")
    return socket.socket(family, kind, proto)


def check_url(url):
    if (
        url.scheme not in ("https", "http")
        or not url.host
        or url.user is not None
        or url.password is not None
        or not url.is_default_port()
        or "%" in url.host
    ):
        raise ImportProblem("Укажите публичную ссылку на рецепт без логина и пароля")


async def download(address):
    url = URL(address.strip())
    connector = aiohttp.TCPConnector(socket_factory=public_socket, force_close=True)
    async with aiohttp.ClientSession(
        connector=connector,
        cookie_jar=aiohttp.DummyCookieJar(),
        headers={
            "Accept": "text/html, application/xhtml+xml",
            "Accept-Encoding": "identity",
        },
        auto_decompress=False,
    ) as session:
        for _ in range(5):
            check_url(url)
            async with session.get(url, allow_redirects=False) as response:
                if response.status in (
                    301,
                    302,
                    303,
                    307,
                    308,
                ) and response.headers.get("Location"):
                    url = url.join(URL(response.headers["Location"]))
                    continue
                if response.status != 200 or response.content_type not in (
                    "text/html",
                    "application/xhtml+xml",
                ):
                    raise ImportProblem(
                        "Сайт не отдал страницу рецепта. Вставьте текст или скриншот"
                    )
                if (
                    response.headers.get("Content-Encoding", "identity").lower()
                    != "identity"
                ):
                    raise ImportProblem(
                        "Сайт прислал неподдерживаемый формат. Вставьте текст рецепта"
                    )
                raw = bytearray()
                async for chunk in response.content.iter_chunked(65536):
                    if len(raw) + len(chunk) > MAX_BYTES:
                        raise ImportProblem(
                            "Страница слишком большая. Вставьте текст рецепта"
                        )
                    raw.extend(chunk)
                return raw.decode(response.charset or "utf-8", errors="replace")
    raise ImportProblem("Слишком много перенаправлений")


def recipe_nodes(node):
    if isinstance(node, list):
        for child in node:
            yield from recipe_nodes(child)
    elif isinstance(node, dict):
        types = node.get("@type", [])
        if isinstance(types, str):
            types = [types]
        if isinstance(types, list) and "Recipe" in types:
            yield node
        for key in ("@graph", "mainEntity", "itemListElement", "item"):
            yield from recipe_nodes(node.get(key))


def steps(value):
    if isinstance(value, str):
        return [value.strip()] if value.strip() else []
    if isinstance(value, list):
        return [line for item in value for line in steps(item)]
    if isinstance(value, dict):
        return steps(
            value.get("itemListElement") or value.get("text") or value.get("name")
        )
    return []


class RecipeParser(HTMLParser):
    """Collect Schema.org Recipe JSON-LD or visible microdata, including Povar.ru."""

    def __init__(self):
        super().__init__()
        self.records = []
        self.fields = {}
        self.active = []
        self.depth = {}

    def handle_starttag(self, tag, attrs):
        self.depth[tag] = self.depth.get(tag, 0) + 1
        attrs = dict(attrs)
        prop = attrs.get("itemprop")
        if tag == "script" and attrs.get("type") == "application/ld+json":
            prop = "json"
        elif tag == "h1":
            prop = "title"
        elif prop == "text" and any(
            field[1] == "recipeInstructions" for field in self.active
        ):
            prop = "step"
        elif prop not in (
            "recipeIngredient",
            "recipeInstructions",
            "recipeYield",
            "totalTime",
            "cookTime",
        ):
            return
        content = attrs.get("content") or attrs.get("datetime")
        if content:
            self.fields.setdefault(prop, []).append(content)
        elif tag not in ("meta", "img", "link", "br", "input") and len(self.active) < 8:
            self.active.append(((tag, self.depth[tag]), prop, []))

    def handle_data(self, data):
        for _, _, parts in self.active:
            parts.append(data)

    def handle_endtag(self, tag):
        depth = self.depth.get(tag, 0)
        self.depth[tag] = max(0, depth - 1)
        for i in reversed(range(len(self.active))):
            if self.active[i][0] != (tag, depth):
                continue
            _, prop, parts = self.active.pop(i)
            if prop == "json":
                try:
                    self.records.extend(recipe_nodes(json.loads("".join(parts))))
                except (ValueError, RecursionError):
                    pass
            else:
                text = " ".join(" ".join(parts).split())
                if text:
                    self.fields.setdefault(prop, []).append(text)
            break


def extract(html):
    parser = RecipeParser()
    parser.feed(html)
    parser.close()
    f = parser.fields
    parser.records.append(
        {
            "name": f.get("title", [""])[0],
            "recipeIngredient": f.get("recipeIngredient"),
            "recipeInstructions": f.get("step") or f.get("recipeInstructions"),
            "recipeYield": f.get("recipeYield"),
            "totalTime": f.get("totalTime") or f.get("cookTime"),
        }
    )
    for record in parser.records:
        ingredients = steps(record.get("recipeIngredient"))
        method = steps(record.get("recipeInstructions"))
        if ingredients and method:
            return json.dumps(
                {
                    "name": record.get("name"),
                    "recipeYield": record.get("recipeYield"),
                    "totalTime": record.get("totalTime") or record.get("cookTime"),
                    "ingredients": ingredients,
                    "steps": method,
                },
                ensure_ascii=False,
            )
    raise ImportProblem(
        "Не удалось найти ингредиенты и шаги. Вставьте текст или скриншот рецепта"
    )


async def recipe_text(hass, address):
    try:
        async with asyncio.timeout(22):
            html = await download(address)
            return await hass.async_add_executor_job(extract, html)
    except ImportProblem:
        raise
    except (
        aiohttp.ClientError,
        TimeoutError,
        OSError,
        ValueError,
        LookupError,
        RecursionError,
        AssertionError,
    ) as err:
        raise ImportProblem(
            "Не удалось прочитать страницу. Проверьте ссылку или вставьте текст рецепта"
        ) from err
