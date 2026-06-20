$(document).on('click', '.btn-delete-BaiThi', function () {
    let id = $(this).data('id');
    $.ajax({
        url: '/BaiThi/Delete/' + id,
        type: 'GET',
        success: function (res) {
            $('#modalContainer').html(res);
            new bootstrap.Modal(document.getElementById('deleteBaiThiModal')).show();
        }
    });
});

$(document).on('submit', '#deleteBaiThiForm', function (e) {
    e.preventDefault();
    $.ajax({
        url: '/BaiThi/Delete',
        type: 'POST',
        data: $(this).serialize(),
        success: function (res) {
            if (res.success) {
                bootstrap.Modal.getInstance(document.getElementById('deleteBaiThiModal')).hide();
                loadBaiThis(currentPage);
            }
        }
    });
});