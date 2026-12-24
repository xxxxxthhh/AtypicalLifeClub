from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[3]
# 只授权给个人使用的付费接口和它的 key。这里是公开仓库，数据和 key 都不能进来。
# 只能拦住接口地址和 key；手抄进来的数字仍要靠审查来源发现。
LICENSED = re.compile(rb'(?:api|mcp)\.equibles\.com|\beq_[A-Za-z0-9]{16,}', re.IGNORECASE)
FOLDERS = ('static/invest', 'scripts', 'docs', 'content')


class LicensedDataTests(unittest.TestCase):
    def test_public_site_has_no_licensed_endpoint_or_key(self):
        found = [
            str(path.relative_to(ROOT))
            for folder in FOLDERS
            for path in (ROOT / folder).rglob('*')
            if path.is_file() and path.stem.split('.')[0] != Path(__file__).stem and LICENSED.search(path.read_bytes())
        ]
        self.assertEqual(found, [])

    def test_pattern_matches_endpoint_and_key(self):
        self.assertTrue(LICENSED.search(b'https://api.equibles' + b'.com/v1/stocks'))
        self.assertTrue(LICENSED.search(b'Bearer eq_' + b'a1B2' * 6))
        self.assertFalse(LICENSED.search(b'eq_weight freq_table seq_length'))


if __name__ == '__main__':
    unittest.main()
