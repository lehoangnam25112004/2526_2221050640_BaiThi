$(document).on('click', '#btnAddBaiThi', function () {
    $.get('/BaiThi/Create', function (res) {
        $('#modalContainer').html(res);
        new bootstrap.Modal($('#createBaiThiModal')[0]).show();
    });
});

$(document).on('submit', '#createBaiThiForm', function (e) {
    e.preventDefault();
    $.post('/BaiThi/Create', $(this).serialize(), function (res) {
        if (res.success) {
            $('.modal').modal('hide');
            loadBaiThis(currentPage);
        } else { 
            $('#modalContainer').html(res); 
        }
    });
});