### 🚀 Optimized PNPM Workspace Setup (Recommended)
This project is now part of a **PNPM Workspace**. To reinstall all dependencies (including shared assets), run the following from the **Documents root directory**:
```bash
pnpm install
```
This will automatically link all shared modules (like `@shared/db`) and deduplicate your space usage.

---

### ⚠️ Legacy Manual Reinstallation (Deprecated)
To resume development manually (if you move this project outside the workspace):

| Artifact Deleted | Restoration Command |
| :--- | :--- |
| `node_modules` | `npm install` |
| `dist` | `npm run build` |

### History of Deletions
| Date | Folder Removed | Size (Estimated) |
| :--- | :--- | :--- |
| 2026-04-07 | `node_modules` | 187 MB |
| 2026-04-07 | `dist` | 348 KB |
