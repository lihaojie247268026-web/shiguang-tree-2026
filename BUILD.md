# 冬夜来信网页版

根目录是静态站点。网页入口引用已打包的 winter-v25.js。修改 app.bundle.js、hands.js、gesture-files.js、snowlight.js 或 custom-config.json 后，在项目根目录重新打包，再发布入口和产物。换文件名时同步 index.html 的 modulepreload 和 script。

```sh
npx --yes esbuild@0.28.2 app.bundle.js --bundle --minify --format=esm --target=es2020 --outfile=winter-v25.js
```

## 手势资源

- vendor/mp035 使用 [MediaPipe Tasks Vision 0.10.35](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.35) 的 JS 和两种 WebAssembly 运行库，按设备能力二选一。保留旧版 vendor/mediapipe 资源用于历史页面。[Apache 2.0 许可](vendor/mediapipe/LICENSE)。
- 轻量版使用 Google MediaPipe 的 [palm_detection_lite.tflite](https://storage.googleapis.com/mediapipe-assets/palm_detection_lite.tflite) 和 [hand_landmark_lite.tflite](https://storage.googleapis.com/mediapipe-assets/hand_landmark_lite.tflite)。核对张量格式后，补入原版 hand_landmarker.task 的归一化元数据和标签，按原来的两个文件名打包。模型参数保持原样。
- public/gestures 下的文件是上述模型包和运行库分别经 gzip 压缩后以 480 KiB 为上限切分的内容。gesture-files.js 依次列出分片的 SHA-256 和字节数。读取时逐块核验，完成后再在设备内解压。
- vendor/fflate/unzip.js 仅打包了 [fflate 0.8.2](https://www.npmjs.com/package/fflate/v/0.8.2) 的 gunzipSync 和相关依赖。[MIT 许可](vendor/fflate/LICENSE)。
- 缩略图和小尺寸背景与 [照片清单](photos/credits.txt) 同源。打开单张照片时才加载对应的大图。
