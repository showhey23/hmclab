# hmclab

セキュリティとマネジメントの学習サイト。静的な HTML / CSS / JS だけで動く。

| 教材 | フォルダ | 状態 |
|---|---|---|
| Claude 認定資格（Associate / Architect） | `ccaf/` | 公開できる |
| PMP | `pmp/` | 公開できる |
| AAISM | `aaism/` | 公開できる（現行の試験要綱。2027-05-18 に改訂予定） |
| MITRE（ATT&CK v20.2、ATLAS、D3FEND、CWE・CAPEC、ICS・Mobile、EMB3D） | `mitre/` | 公開できる |
| AWS・Azure セキュリティ設計図帳 | `cloud-security/` | 公開できる |
| NIST SP 800-53 | `sp800-53/` | 公開できる |
| Agentic SecOps | `agentic-secops/` | 公開できる |
| セキュリティ参照アーキテクチャ | `architecture/` | 公開できる |

## ローカルで見る

```powershell
python -m http.server 8080
```

`http://localhost:8080` を開く。MITRE の画面は `file://` では動かない。
