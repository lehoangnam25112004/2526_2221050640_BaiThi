$(document).on('click', '.btn-delete-PhongBan', function () {
    let id = $(this).data('id');
    $.ajax({
        url: '/PhongBan/Delete/' + id,
        type: 'GET',
        success: function (res) {
            $('#modalContainer').html(res);
            new bootstrap.Modal(document.getElementById('deletePhongBanModal')).show();
        }
    });
});

$(document).on('submit', '#deletePhongBanForm', function (e) {
    e.preventDefault();
    $.ajax({
        url: '/PhongBan/Delete',
        type: 'POST',
        data: $(this).serialize(),
        success: function (res) {
            if (res.success) {
                bootstrap.Modal.getInstance(document.getElementById('deletePhongBanModal')).hide();
                loadPhongBans(currentPage);
            }
        }
    });
});