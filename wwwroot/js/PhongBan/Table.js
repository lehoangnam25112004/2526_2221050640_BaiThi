function loadBaiThis(page = 1) {
    currentPage = page;

    $.ajax({
        url: '/BaiThi/GetBaiThis',
        type: 'GET',
        data: {
            page: currentPage,
            pageSize: currentPageSize
        },
        beforeSend: function () {
            $('#BaiThiTableContainer').html(`
                <div class="text-center p-5">
                    <div class="spinner-border text-primary" role="status"></div>
                    <div class="mt-2">Đang tải danh sách ...</div>
                </div>
            `);
        },
        success: function (response) {
            $('#BaiThiTableContainer').html(response);
        },
        error: function () {
            $('#BaiThiTableContainer').html(`
                <div class="alert alert-danger">Lỗi khi tải dữ liệu.</div>
            `);
        }
    });
}


$(document).on('click', '.pagination-link', function (e) {
    e.preventDefault();
    
    
    if ($(this).parent().hasClass('disabled')) {
        return;
    }

    let page = $(this).data('page');
    loadBaiThis(page);
});


$(document).on('change', '#pageSizeSelect', function () {
    currentPageSize = $(this).val(); 
    loadBaiThis(1); 
});