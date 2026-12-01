@echo off
chcp 65001 > nul
echo ========================================================
echo   [NGUYEN MANH PORTFOLIO] - ĐỒNG BỘ CHỨNG CHỈ TỰ ĐỘNG
echo ========================================================
echo.
echo Đang quét thư mục /certificate...
echo Đang chuyển đổi PDF sang ảnh Preview sắc nét...
echo Đang cập nhật certificates.json và index.html...
echo.

python sync_certificates.py

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [THÀNH CÔNG] Đã cập nhật xong tất cả chứng chỉ lên trang web!
    echo Hãy mở index.html và nhấn F5 để xem kết quả.
) else (
    echo.
    echo [LỖI] Có lỗi xảy ra trong quá trình đồng bộ. Vui lòng kiểm tra Python.
)

echo.
pause
