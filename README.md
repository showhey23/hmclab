# hmclab

セキュリティとマネジメントの学習サイト。静的な HTML / CSS / JS だけで動く。

| 教材 | フォルダ | 状態 |
|---|---|---|
| Claude 認定資格（Associate / Architect） | `ccaf/` | 公開できる |
| PMP | `pmp/` | 公開できる |
| AAISM | `aaism/` | 準備中（最新の試験シラバスに合わせて作り直す） |
| MITRE ATT&CK | `mitre/` | 公開できる |
| AWS・Azure セキュリティ設計図帳 | `cloud-security/` | 公開できる |

## ローカルで見る

```powershell
python -m http.server 8080
```

`http://localhost:8080` を開く。MITRE の画面は `file://` では動かない。
