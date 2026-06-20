$(document).on('click', '#btnAddPhongBan', function () {
    $.get('/PhongBan/Create', function (res) {
        $('#modalContainer').html(res);
        new bootstrap.Modal($('#createPhongBanModal')[0]).show();
    });
});

$(document).on('submit', '#createPhongBanForm', function (e) {
    e.preventDefault();
    $.post('/PhongBan/Create', $(this).serialize(), function (res) {
        if (res.success) {
            $('.modal').modal('hide');
            loadPhongBans(currentPage);
        } else { 
            $('#modalContainer').html(res); 
        }
    });
});