$(document).ready(function () {
    if (typeof $.fn.waypoint !== 'undefined') {

        $('#datos-curiosos').waypoint(function () {
            $('.dato-numero').each(function () {
                const $this = $(this);
                const target = parseInt($this.data('numero'));

                $this.prop('Counter', 0).animateNumber({
                    number: target,
                    easing: 'swing',
                    step: function (now, tween) {
                        if (target >= 1000) {
                            $(this).text(Math.floor(now).toLocaleString());
                        } else {
                            $(this).text(Math.floor(now));
                        }
                    }
                }, 3000);
            });

            this.destroy();

        }, { offset: '80%' });

    } else {
        console.log('Waypoints no cargado');
    }
});