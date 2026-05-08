jQuery(document).ready(function ($) {

    // =========================
    // TYPE EFFECT
    // =========================
    function typeEffect(element, text, speed = 20) {

        let i = 0;

        function typing() {

            if (i < text.length) {

                element.append(text.charAt(i));

                i++;

                // Auto scroll xuống cuối
                $('#response-area').scrollTop(
                    $('#response-area')[0].scrollHeight
                );

                setTimeout(typing, speed);

            }

        }

        typing();
    }

    // =========================
    // SEND MESSAGE
    // =========================
    $('#send-btn').on('click', function () {

        var $btn = $(this);

        var $responseContainer = $('#response-area');

        var userInput = $('#gemini-query').val().trim();

        if (!userInput) return;

        // =========================
        // USER MESSAGE
        // =========================
       var userHtml = `
    <div class="message-row user-row">
        <div class="message-content user-message">
            ${userInput}
        </div>
    </div>
`;

        $responseContainer.append(userHtml);

        // Clear input
        $('#gemini-query').val('');

        // Scroll xuống cuối
        $responseContainer.scrollTop(
            $responseContainer[0].scrollHeight
        );

        // =========================
        // LOADING
        // =========================
        $btn
            .prop('disabled', true)
            .html('Đang xử lý...');

        var $loadingMsg = $(`
            <div class="message-row ai-row loading-row">

                <img 
                    src="${gemini_ajax.avatar}" 
                    class="msg-avatar"
                >

                <div class="message-content typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

            </div>
        `);

        $responseContainer.append($loadingMsg);

        // Scroll xuống cuối
        $responseContainer.scrollTop(
            $responseContainer[0].scrollHeight
        );

        // =========================
        // AJAX
        // =========================
        $.ajax({

            url: gemini_ajax.url,

            type: 'POST',

            data: {
                action: 'call_gemini_control',
                user_data: userInput
            },

            // =========================
            // SUCCESS
            // =========================
            success: function (response) {

                // Enable button
                $btn
                    .prop('disabled', false)
                    .html('Gửi <i class="send-icon">➤</i>');

                // Remove loading
                $('.loading-row').remove();

                if (response.success) {

                    var $aiElement = $(`
                        <div class="message-row ai-row">

                            <img 
                                src="${gemini_ajax.avatar}" 
                                class="msg-avatar"
                            >

                            <div class="message-content ai-text"></div>

                        </div>
                    `);

                    $responseContainer.append($aiElement);

                    // TYPE EFFECT
                    typeEffect(
                        $aiElement.find('.ai-text'),
                        response.data,
                        15
                    );

                } else {

                    $responseContainer.append(`
                        <div class="error-msg">
                            Lỗi: ${response.data}
                        </div>
                    `);

                }

                // Focus input
                $('#gemini-query').focus();

                // Scroll cuối
                $responseContainer.scrollTop(
                    $responseContainer[0].scrollHeight
                );

            },

            // =========================
            // AJAX ERROR
            // =========================
            error: function () {

                // Enable button
                $btn
                    .prop('disabled', false)
                    .html('Gửi <i class="send-icon">➤</i>');

                // Remove loading
                $('.loading-row').remove();

                $responseContainer.append(`
                    <div class="error-msg">
                        Lỗi kết nối máy chủ.
                    </div>
                `);

                // Scroll cuối
                $responseContainer.scrollTop(
                    $responseContainer[0].scrollHeight
                );

            }

        });

    });

    // =========================
    // ENTER TO SEND
    // =========================
    $('#gemini-query').on('keydown', function (e) {

        if (e.which === 13 && !e.shiftKey) {

            e.preventDefault();

            $('#send-btn').click();

        }

    });

    // =========================
    // AUTO RESIZE TEXTAREA
    // =========================
    $('#gemini-query').on('input', function () {

        this.style.height = 'auto';

        this.style.height = this.scrollHeight + 'px';

    });

    // =========================
  // DARK / LIGHT MODE
// =========================

function updateThemeIcon(isDark) {

    if (isDark) {

        $('.theme-toggle-btn i')
            .removeClass('fa-moon')
            .addClass('fa-sun');

    } 
    
    else {

        $('.theme-toggle-btn i')
            .removeClass('fa-sun')
            .addClass('fa-moon');

    }

}

$('#theme-toggle').on('change', function () {

    if ($(this).is(':checked')) {

        $('body').addClass('dark-mode');

        localStorage.setItem('gemini-theme', 'dark');

        updateThemeIcon(true);

    } 
    
    else {

        $('body').removeClass('dark-mode');

        localStorage.setItem('gemini-theme', 'light');

        updateThemeIcon(false);

    }

});

// LOAD SAVED THEME
if (localStorage.getItem('gemini-theme') === 'dark') {

    $('body').addClass('dark-mode');

    $('#theme-toggle').prop('checked', true);

    updateThemeIcon(true);

}

    // =========================
   

});