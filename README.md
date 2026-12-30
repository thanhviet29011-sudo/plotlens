# PlotLens
Offline A4 pen-plotter path inspector • 0.2.0 • Vietnamese UI

Open index.html beside core.js in a modern browser. No build, uploads, machine connection or dependencies. Choose a text file (up to 500 KB) or paste a program. The mountain example starts with zero warnings. The fault example flags a low rapid on line 5 and two segments outside the sheet. Change Z2 to Z5 and X-220 to X-25 to clear them.

## Coordinate contract
The default sheet is A4 portrait (210 × 297 mm) with a top-right origin. Select any corner and custom dimensions from 1 to 2,000 mm per side. Positive X points right and positive Y up. The sample buttons restore defaults. Z ≤ 0 counts as drawing. Distances exclude Z. Red marks flagged moves. Outside portions are clipped. The report shows at most 100 messages.

One block per line. Require standalone G21 and G90 before moves. Accept G17, explicit G0/G1 with XYZF words (separate Z from XY), M5 and M30. Semicolon and simple parenthetical comments supported. Unknown commands stop the preview. Metrics then describe only the parsed prefix. No modal shorthand, arcs, offsets, controller validation, velocity checks or collision model. Never use this preview as clearance to run machinery.

## Contributing
Run node test.js with Node 22+ to exercise the parser and demo UI with a mock canvas. For issues include a minimal synthetic input, expected and actual line numbers, and browser version. Remove personal or proprietary data. Include a regression test with fixes.

For compatibility reports, include the sheet size, origin, a short shareable G-code input, and the expected result. Include the controller and firmware when known.

## Hướng dẫn
Giải nén rồi mở index.html. Chọn Thử mẫu lỗi. Sửa Z2 thành Z5 và X-220 thành X-25 trong khung nhập. Kiểm tra số thông báo về 0. Chỉ dùng để xem trước, chưa kiểm chứng trên máy thật.

MIT license. Initial prototype developed with AI assistance.

