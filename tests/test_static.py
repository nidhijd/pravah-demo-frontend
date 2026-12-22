import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class StaticTest(unittest.TestCase):
    def test_verify_button_is_present(self):
        html = (ROOT / "public" / "index.html").read_text(encoding="utf-8")
        self.assertIn("Verify deployment", html)

    def test_app_js_targets_api_port(self):
        script = (ROOT / "public" / "app.js").read_text(encoding="utf-8")
        self.assertIn(":8080", script)


if __name__ == "__main__":
    unittest.main()