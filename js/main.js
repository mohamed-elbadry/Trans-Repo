
let icon = document.querySelector('#togglicon');
let menu = document.querySelector('#navbarNav');

menu.addEventListener('show.bs.collapse', () => {
  icon.src = 'img/icons/close.svg';
});

menu.addEventListener('hide.bs.collapse', () => {
  icon.src = 'img/icons/menu.svg';
});


document.getElementById('file-icon').addEventListener('click', function() {
  document.getElementById('file-input').click();
});

    const selects = document.querySelectorAll('.custom-select');

    selects.forEach(select => {
        const arrow = select.parentElement.querySelector('.custom-arrow');

        select.addEventListener('focus', () => {
            arrow.src = 'img/icons/arrow-up.svg';
        });

        select.addEventListener('change', () => {
            arrow.src = 'img/icons/arrow-down.svg';
        });

        document.addEventListener('click', function (e) {
            if (!select.contains(e.target)) {
                arrow.src = 'img/icons/arrow-down.svg';
            }
        });
    });