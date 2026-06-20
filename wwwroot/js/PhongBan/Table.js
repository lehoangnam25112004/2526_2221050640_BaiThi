function loadPhongBans(page = 1) {
    currentPage = page;

    $.ajax({
        url: '/PhongBan/GetPhongBans',
        type: 'GET',
        data: {
            page: currentPage,
            pageSize: currentPageSize
        },
        beforeSend: function () {
            $('#PhongBanTableContainer').html(`
                <div class="text-center p-5">
                    <div class="spinner-border text-primary" role="status"></div>
                    <div class="mt-2">Đang tải danh sách ...</div>
                </div>
            `);
        },
        success: function (response) {
            $('#PhongBanTableContainer').html(response);
        },
        error: function () {
            $('#PhongBanTableContainer').html(`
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
    loadPhongBans(page);
});


$(document).on('change', '#pageSizeSelect', function () {
    currentPageSize = $(this).val(); 
    loadPhongBans(1); 
});