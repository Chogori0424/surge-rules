# Biliverse gRPC 播放请求转发补丁

此模块用于 Surge iOS，配合 [Biliverse/Global](https://github.com/Biliverse/Global) 使用。脚本保留本地构建标记 0.8.25，按 [Apache-2.0](LICENSE) 分发。版本号取自脚本自身，未确认对应的上游 Git 标签。

本地修改抑制上游日志，在选区探测后继续转发播放请求。这样会增加实际请求次数。补丁保留上游选区逻辑，无法补全缺失的播放标识。

使用前请核对模块参数中的地区策略名和 Global 模块提供的 MITM 设置。确保两条播放请求脚本在同类脚本中优先匹配。新版本 Global 未经兼容性验证。播放异常时停用此补丁即可回退。
