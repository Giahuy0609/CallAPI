<?php
/* Template Name: Gemini Control Form */
get_header(); ?>

<div class="gemini-app-wrapper">
    <aside class="sidebar">
        <div class="sidebar-header">
            <div class="search-box">
                <input type="text" placeholder="Tìm kiếm">
             
            </div>
        </div>
        <button class="new-chat-btn">+ Cuộc trò chuyện mới</button>
        <div class="chat-history">
            <div class="history-item active">
                <div class="item-title">Trò chuyện mới</div>
                <div class="item-meta">0 messages <span>Now</span></div>
            </div>
        </div>
    </aside>

    <main class="main-content">
        <header class="main-header">
            <div class="bot-info">
                 <img src="<?php echo get_template_directory_uri(); ?>/assets/images/gemini-color.png" alt="Avatar" class="bot-avatar">
                <span class="bot-name">Trợ Lý AI Germini</span>
            </div>
            <div class="header-actions">
                <label class="theme-toggle-wrapper">

    <input type="checkbox" id="theme-toggle">

    <span class="theme-toggle-btn">
        <i class="fa-solid fa-moon"></i>
    </span>

</label>
            </div>
        </header>

        <div class="chat-display" id="response-area">
            <div class="message-row ai-row">
               <img 
src="<?php echo get_template_directory_uri(); ?>/assets/images/gemini-color.png"
class="msg-avatar"
>
                <div class="message-content">
   Xin chào! Hãy Nhập lời nhắc cho tôi...                </div>
            </div>
        </div>

        <div class="input-container">
            <div class="input-box-wrapper">
                <textarea id="gemini-query" placeholder="Nhập tin nhắn của bạn tại đây..." rows="1"></textarea>
                <button id="send-btn">Gửi <i class="send-icon">➤</i></button>
            </div>
             <div class="quick-tools">

    <button class="tool-btn">
        <img 
            src="<?php echo get_template_directory_uri(); ?>/assets/images/gemini-color.png"
            class="tool-icon"
        >
        Gemini 3.1
    </button>

    <button class="tool-btn">
        <i class="fa-solid fa-wand-magic-sparkles"></i>
        Thương hiệu
    </button>

    <button class="tool-btn">
        <i class="fa-solid fa-file-lines"></i>
        Lời nhắc
    </button>

    <button class="tool-btn">
        <i class="fa-regular fa-image"></i>
        Tải hình ảnh
    </button>

</div>
        </div>
    </main>
</div>



<?php get_footer(); ?>