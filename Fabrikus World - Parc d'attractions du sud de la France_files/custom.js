(function ($) {
    $(document).ready(function () {
        // Add class to body if the browser is IE
        if (navigator.userAgent.indexOf('MSIE') !== -1 || navigator.appVersion.indexOf('Trident/') > 0) {
            $('body').addClass('ie');
        }

        // Add class to body if the browser is Edge
        if (navigator.userAgent.indexOf('Edge') !== -1) {
            $('body').addClass('edge');
        }

        // Add class to body if the browser is Safari
        if (navigator.userAgent.indexOf('Safari') !== -1 && navigator.userAgent.indexOf('Chrome') === -1) {
            $('body').addClass('safari');
        }

        // Add class to body if the browser is Firefox
        if (navigator.userAgent.indexOf('Firefox') !== -1) {
            $('body').addClass('firefox');
        }

        // Add class to body if the browser is Chrome
        if (navigator.userAgent.indexOf('Chrome') !== -1) {
            $('body').addClass('chrome');
        }

        // Add class to body if the browser is Opera
        if (navigator.userAgent.indexOf('Opera') !== -1 || navigator.userAgent.indexOf('OPR') !== -1) {
            $('body').addClass('opera');
        }

        // Add class to body if the device is touch
        if ('ontouchstart' in document.documentElement) {
            $('body').addClass('touch');
        }

        // Add class to body if the device is iOS
        if (navigator.userAgent.match(/(iPod|iPhone|iPad)/)) {
            $('body').addClass('ios');
        }

        // Add class to body if the device is Android
        if (navigator.userAgent.match(/Android/)) {
            $('body').addClass('android');
        }

        // Add class to body if the device is Windows Phone
        if (navigator.userAgent.match(/Windows Phone/)) {
            $('body').addClass('windows-phone');
        }

        // Add class to body if the device is BlackBerry
        if (navigator.userAgent.match(/BlackBerry/)) {
            $('body').addClass('blackberry');
        }

        // CF7 binding
        $('input[data-name]').on('change', function () {
            const control = $(this).closest('form').find('[name="' + $(this).attr('data-name') + '"]');
            if (control.attr('type') == 'checkbox') {
                control.prop("checked", !control.prop("checked"));
            } else {
                control.val($(this).val());
            }
        });
    });
})(jQuery);