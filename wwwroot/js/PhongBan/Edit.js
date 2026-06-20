$(document).on('click', '.btn-edit-BaiThi', function () {
    let id = $(this).data('id');
    $.ajax({
        url: '/BaiThi/Edit/' + id,
        type: 'GET',
        success: function (res) {
            $('#modalContainer').html(res);
            new bootstrap.Modal(document.getElementById('editBaiThiModal')).show();
        }
    });
});

$(document).on('submit', '#editBaiThiForm', function (e) {
    e.preventDefault();
    $.ajax({
        url: '/BaiThi/Edit',
        type: 'POST',
        data: $(this).serialize(),
        success: function (res) {
            if (res.success) {
                bootstrap.Modal.getInstance(document.getElementById('editBaiThiModal')).hide();
                loadBaiThis(currentPage);
            } else {
                $('#modalContainer').html(res); 
            }
        }
    });
});