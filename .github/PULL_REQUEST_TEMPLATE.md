## 变更类型 / Change Type

- [ ] 新增课程（双语成对） / Add new course (ZH + EN)
- [ ] 更新现有课程链接或内容 / Update existing course links or content
- [ ] 修复失效链接或排版错误 / Fix broken links or typos
- [ ] 工程化 / 脚本 / 主题体验优化 / Engineering, scripts, or site UX

## 变更说明 / Summary

<!-- 请简述本次 PR 修改了哪些页面或功能 -->

## 提交前检查清单 / Pre-submit Checklist

- [ ] 新增或修改页面已同时更新中文 `.md` 与英文 `.en.md` 版本（100% 双语齐平）
- [ ] 若新增页面，已在 `mkdocs.yml` 的 `nav` 中注册（及按需更新 `nav_translations`）
- [ ] 已运行 `python scripts/generate_catalog.py` 同步课程总表与 `docs/llms.txt`（若涉及课程增改）
- [ ] 已运行 `python scripts/check_docs.py` 且结果无 Error
- [ ] 所有外部链接均已人工或工具核验可正常访问
