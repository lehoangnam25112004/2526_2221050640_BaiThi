$(document).on('click', '.btn-edit-PhongBan', function () {
    let id = $(this).data('id');
    $.ajax({
        url: '/PhongBan/Edit/' + id,
        type: 'GET',
        success: function (res) {
            $('#modalContainer').html(res);
            new bootstrap.Modal(document.getElementById('editPhongBanModal')).show();
        }
    });
});

$(document).on('submit', '#editPhongBanForm', function (e) {
    e.preventDefault();
    $.ajax({
        url: '/PhongBan/Edit',
        type: 'POST',
        data: $(this).serialize(),
        success: function (res) {
            if (res.success) {
                bootstrap.Modal.getInstance(document.getElementById('editPhongBanModal')).hide();
                loadPhongBans(currentPage);
            } else {
                $('#modalContainer').html(res); 
            }
        }
    });
});