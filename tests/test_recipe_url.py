"""Offline tests for recipe extraction and URL restrictions."""

import json
import sys
import unittest
from pathlib import Path

sys.path.insert(
    0, str(Path(__file__).resolve().parents[1] / "custom_components" / "ha_cooking")
)
from recipe_url import URL, ImportProblem, check_url, extract, public_socket


class RecipeTest(unittest.TestCase):
    def test_microdata(self):
        data = json.loads(
            extract("""
        <h1>Каша</h1><meta itemprop="totalTime" content="PT15M">
        <span itemprop="recipeYield">2</span>
        <li itemprop="recipeIngredient"><span>Рис</span><span>100 г</span></li>
        <div itemprop="recipeInstructions"><div>1</div><p itemprop="text">Промыть</p></div>
        <div itemprop="recipeInstructions"><p itemprop="text">Варить</p></div>
        <p itemprop="text">Комментарий</p>""")
        )
        self.assertEqual(data["ingredients"], ["Рис 100 г"])
        self.assertEqual(data["steps"], ["Промыть", "Варить"])
        self.assertEqual(data["totalTime"], ["PT15M"])
        self.assertEqual(data["recipeYield"], ["2"])

    def test_graph(self):
        data = json.loads(
            extract("""<script type="application/ld+json">
        {"@graph":[{"@type":"Recipe","name":"Soup","recipeIngredient":["Water"],
        "recipeInstructions":[{"@type":"HowToSection","itemListElement":[{"text":"Boil"}]}]}]}
        </script>""")
        )
        self.assertEqual(data["steps"], ["Boil"])

    def test_missing(self):
        with self.assertRaises(ImportProblem):
            extract("<h1>Sign in</h1>")

    def test_destinations(self):
        for addr in (
            "127.0.0.1",
            "::1",
            "::ffff:192.168.1.1",
            "169.254.169.254",
            "10.0.0.1",
            "fe80::1",
        ):
            with self.assertRaises(ImportProblem):
                public_socket((0, 0, 0, "", (addr, 80)))
        for url in (
            "file:///tmp/example",
            "https://user:pass@example.com",
            "http://example.com:8123",
        ):
            with self.assertRaises(ImportProblem):
                check_url(URL(url))
