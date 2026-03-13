$(function () {
    // 윈도우를 스크롤했을 때 할일
    $(window).scroll(function(){
        // 만약에 스크롤이 200 이상이면
        if($(window).scrollTop() >= 200){
            // gotop 보여라
            $('.gotop').fadeIn()
        }else{  // 아니면
            // gotop 사라져
            $('.gotop').fadeOut()
        }
    })
    
    
    // gotop 클릭했을 때 할일
    $('.gotop').click(function(e){
        // 맨 위로 올라가야함
        e.preventDefault()
        $('html, body').animate({
            scrollTop : 0
        },1000)
    })

    $(window).scroll(function(){
        let scrolled = $(window).scrollTop() >=$('.design').offset().top
        $('.design img').toggleClass('on',scrolled)
    })

    $('header ul li').click(function(e){
        e.preventDefault()
        let idx = $(this).index()
        let sd = $('main > *').eq(idx).offset().top-100
        $('html, body').animate({
            scrollTop : sd
        })
    })
})
