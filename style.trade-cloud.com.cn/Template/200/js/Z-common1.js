
(function($){
// windows size
var mouseover_tid = [];
var mouseout_tid = [];
var winWidth = 0;
var winHeight = 0;
//function winSize(){
//	//if (window.innerWidth)
////		winWidth = window.innerWidth;
////	else if ((document.body) && (document.body.clientWidth))
////		winWidth = document.body.clientWidth;
////	if (window.innerHeight)
////		winHeight = window.innerHeight;
////	else if ((document.body) && (document.body.clientHeight))
////		winHeight = document.body.clientHeight;
////	if (document.documentElement  && document.documentElement.clientHeight && document.documentElement.clientWidth)
////	{
////        //winHeight = document.documentElement.clientHeight;
//////        winWidth = document.documentElement.clientWidth;
////	}
////	if(winWidth<769){
////			
////		//	if($('.mobile-head-items').length<1 && $('.mobile-nav-items').length<1 && $('.mobile-cart-items').length<1){
//////
//////			//var mobileService='<div class="mobile-head-items"><div class="mobile-head-item mobile-head-home"><div class="title"><a href="/"></a></div></div><div class="mobile-head-item mobile-head-nav"><div class="title"></div><div class="main-content-wrap side-content-wrap"><div class="content-wrap"></div></div></div><div class="mobile-head-item mobile-head-language"><div class="title"></div><div class="main-content-wrap side-content-wrap"><div class="content-wrap"></div></div></div><div class="mobile-head-item mobile-head-search"><div class="title"></div><div class="main-content-wrap middle-content-wrap"><div class="content-wrap"></div></div></div> <div class="mobile-head-item mobile-head-social"><div class="title"></div><div class="main-content-wrap middle-content-wrap"><div class="content-wrap"></div></div></div></div>'
////////			$('.head-wrapper').append(mobileService)
////////			if($('body .aside').length>0){
////////				$('.mobile-head-items').append('<div class="mobile-head-item mobile-head-aside"><div class="title"></div><div class="main-content-wrap side-content-wrap"><div class="content-wrap"></div></div></div>')
////////				}
////////			if($('.mobile-contact').length<1 && $('.head-contact').length>0){
////////				var mobileContact='<div class="mobile-contact"></div>'
////////				$('body').append(mobileContact)
////////			}
////////		 
////////		  mobileTabContainer('.tab-content-wrap','.tab-title','.tab-panel','span','.tab-panel-content')
//////					
////////
////////$('.mobile-head-item').each(function(){
////////	$(this).find('.title').click(function(){
////////		if($(this).parents('.mobile-head-item').find('.main-content-wrap').length>0){
////////		var pItem=$(this).parents('.mobile-head-item')
////////		if(!pItem.find('.main-content-wrap').hasClass('show-content-wrap')){
////////			pItem.find('.main-content-wrap').addClass('show-content-wrap')
////////			pItem.find('.side-content-wrap').stop().animate({'left':'0'},300)
////////			pItem.find('.middle-content-wrap').addClass('middle-show-content-wrap')
////////			pItem.find('.side-content-wrap').append("<b class='mobile-ico-close'></b>")
////////			
////////			pItem.siblings('.mobile-head-item').find('.main-content-wrap').removeClass('show-content-wrap')
////////		 	pItem.siblings('.mobile-head-item').find('.side-content-wrap').stop().animate({'left':'-70%'},300) 
////////			pItem.siblings('.mobile-head-item').find('.middle-content-wrap').removeClass('middle-show-content-wrap')
////////			pItem.siblings('.mobile-head-item').find('.side-content-wrap .mobile-ico-close').remove()
////////			if($('.container').find('.mobile-body-mask').length<1){
////////				$('.container').append('<div class="mobile-body-mask"></div>')
////////			}
////////			 
////////		}
////////		else{
////////			pItem.find('.main-content-wrap').removeClass('show-content-wrap')
////////			pItem.find('.side-content-wrap').stop().animate({'left':'-70%'},300) 
////////			pItem.find('.middle-content-wrap').removeClass('middle-show-content-wrap')
////////			pItem.find('.side-content-wrap .mobile-ico-close').remove()
////////			}
////////		$('.mobile-body-mask').click(function(){
////////			$('.mobile-body-mask').remove()
////////			$('.mobile-head-item .main-content-wrap').removeClass('show-content-wrap')
////////			$('.mobile-head-item .side-content-wrap').animate({'left':'-70%'},300) 
////////			$('.mobile-head-item .middle-content-wrap').removeClass('middle-show-content-wrap')
////////			$('.mobile-head-item .side-content-wrap .mobile-ico-close').remove()
////////
////////		})	
////////		$('.mobile-ico-close').click(function(){
////////			$('.mobile-body-mask').remove()
////////			$('.mobile-head-item .main-content-wrap').removeClass('show-content-wrap')
////////			$('.mobile-head-item .side-content-wrap').stop().animate({'left':'-70%'},300) 
////////			$('.mobile-head-item .middle-content-wrap').removeClass('middle-show-content-wrap')
////////			$('.mobile-head-item .side-content-wrap .mobile-ico-close').remove()
////////
////////		})	
////////		
////////		}
////////	})
////////})
////////
////////$('.change-language .change-language-cont ').clone().appendTo('.mobile-head-item.mobile-head-language .main-content-wrap .content-wrap')
////////$('.head-search .head-search-form').clone().appendTo('.mobile-head-item.mobile-head-search .main-content-wrap .content-wrap')
////////$('.nav-bar .nav').clone().appendTo('.mobile-head-item.mobile-head-nav .main-content-wrap .content-wrap')
////////$('.head-social').clone().appendTo('.mobile-head-item.mobile-head-social .main-content-wrap .content-wrap')
////////$('.aside .aside-wrap').clone().appendTo('.mobile-head-item.mobile-head-aside .main-content-wrap .content-wrap')
////////$('.head-contact').clone().appendTo('.mobile-contact')
//////
//////		}
//////$(document).ready(function(){
////////	$('#rev_slider_3_1 ul li').each(function(index){
////////		 if((index+1)%2==0){
////////			 $(this).removeClass('evenItem')
////////			$(this).find('.tp-caption.itemImg').addClass('lfb').removeClass('lft').attr('data-x','700')
////////			$(this).find('.tp-caption.itemTitle').attr('data-x','0') 
////////			$(this).find('.tp-caption.itemDetail').addClass('lfl').removeClass('lfr').attr('data-x','0')
////////			$(this).find('.tp-caption.itemMore').attr('data-x','0')  
////////			 }
////////	
////////		})
//////	 
//////	
//////	})
////	}
//
//	//mobile end
//	//else{
////		
////		
//////	$(document).ready(function(){
//////		 
//////		$('.mobile-body-mask,.mobile-head-items,.mobile-nav-items,.mobile-cart-items,.mobile-tab-items,.mobile-contact').remove()	
////		
////	//nav
//////$('.nav').children('li').each(function(){
//////	var te=$(this).children('a').children('em').text()
//////	$(this).children('a').children('em').attr('data-hover',te)
//////	})
//// 
//////	$('.nav li').each(function(index){
//////			if($(this).children('ul').length>0){
//////			$(this).append("<div class='nav-ico'></div>")
//////			$(this).hover( 
//////
//////				function(){
//////
//////					var _self = this;
//////
//////					clearTimeout(mouseout_tid[index]);
//////
//////					mouseover_tid[index] = setTimeout(function() {
//////
//////						$(_self).children('ul').fadeIn();
//////
//////					}, 50);
//////
//////				},
//////
//////	 			function(){
//////
//////					var _self = this;
//////
//////					clearTimeout(mouseover_tid[index]);
//////
//////					mouseout_tid[index] = setTimeout(function() {
//////
//////						$(_self).children('ul').fadeOut();
//////
//////				  }, 50);
//////
//////				}
//////
//////			);
//////
//////			}
//////			
//////		})
////	
////	
////	
////	 
//// 
////
//////$('.synopsis-item').each(function(){
//////	$('.synopsis-item').eq(1).addClass('current')
//////	$(this).hover(function(){
//////		$(this).addClass('current').siblings().removeClass('current')
//////		})
//////	})
//////			
//// 
////// })
////// 
//// 
//// 	
//////$(document).ready(function(){
//////
////////		$('.products-scroll-list').each(function(){
////////		  if($(this).find('li').length>1){
////////	   
////////		  $(".products-scroll-list").jCarouselLite({
////////			 btnPrev: ".products-scroll-btn-prev",
////////			 btnNext: ".products-scroll-btn-next",
////////			 speed:100,
////////			 auto:false,
////////			 scroll:1,
////////			 visible:5,
////////			 vertical:true,
////////			 circular:false,
////////			 onMouse:true
////////		  });
////////		  }	
////////		   	  
////////   })
//////	})
////	
////		}	
////	
//}  
//$(function(){
//    winSize();
//})
//$(window).resize(function() {
//  winSize();
//});

})(jQuery);
//$(document).ready(function(){
//	
// 
//});


//$.fn.kxbdMarquee = function(options){
//        var opts = $.extend({},$.fn.kxbdMarquee.defaults, options);
//        
//        return this.each(function(){
//            var $marquee = $(this);
//            var _scrollObj = $marquee.get(0);
//            var scrollW = $marquee.width();
//            var scrollH = $marquee.height();
//            var $element = $marquee.children(); 
//            var $kids = $element.children();
//            var scrollSize=0;
//            var _type = (opts.direction == 'left' || opts.direction == 'right') ? 1:0;
//            $element.css(_type?'width':'height',10000);
//            if (opts.isEqual) {
//                scrollSize = $kids[_type?'outerWidth':'outerHeight']() * $kids.length;
//            }else{
//                $kids.each(function(){
//                    scrollSize += $(this)[_type?'outerWidth':'outerHeight']();
//                });
//            }
//            if (scrollSize<(_type?scrollW:scrollH)) return; 
//            $element.append($kids.clone()).css(_type?'width':'height',scrollSize*2);
//            
//            var numMoved = 0;
//            function scrollFunc(){
//                var _dir = (opts.direction == 'left' || opts.direction == 'right') ? 'scrollLeft':'scrollTop';
//                if (opts.loop > 0) {
//                    numMoved+=opts.scrollAmount;
//                    if(numMoved>scrollSize*opts.loop){
//                        _scrollObj[_dir] = 0;
//                        return clearInterval(moveId);
//                    } 
//                }
//                if(opts.direction == 'left' || opts.direction == 'up'){
//                    _scrollObj[_dir] +=opts.scrollAmount;
//                    if(_scrollObj[_dir]>=scrollSize){
//                        _scrollObj[_dir] = 0;
//                    }
//                }else{
//                    _scrollObj[_dir] -=opts.scrollAmount;
//                    if(_scrollObj[_dir]<=0){
//                        _scrollObj[_dir] = scrollSize;
//                    }
//                }
//            }
//            var moveId = setInterval(scrollFunc, opts.scrollDelay);
//            $marquee.hover(
//                function(){
//                    clearInterval(moveId);
//                },
//                function(){
//                    clearInterval(moveId);
//                    moveId = setInterval(scrollFunc, opts.scrollDelay);
//                }
//            );
//        });
//    };
//    $.fn.kxbdMarquee.defaults = {
//        isEqual:true,
//        loop: 0,
//        direction: 'left',
//        scrollAmount:1,
//        scrollDelay:20
//
//    };
//    $.fn.kxbdMarquee.setDefaults = function(settings) {
//        $.extend( $.fn.kxbdMarquee.defaults, settings );
//    };


//scroll
//(function($){$.fn.jCarouselLite=function(o){o=$.extend({btnPrev:null,btnNext:null,btnGo:null,mouseWheel:false,onMouse: false,auto:null,speed:500,easing:null,vertical:false,circular:true,visible:4,start:0,scroll:1,beforeStart:null,afterEnd:null},o||{});return this.each(function(){var b=false,animCss=o.vertical?"top":"left",sizeCss=o.vertical?"height":"width";var c=$(this),ul=$("ul",c),tLi=$("li",ul),tl=tLi.size(),v=o.visible;var TimeID=0;if(o.circular){ul.prepend(tLi.slice(tl-v-1+1).clone()).append(tLi.slice(0,v).clone());o.start+=v}var f=$("li",ul),itemLength=f.size(),curr=o.start;c.css("visibility","visible");f.css({overflow:"",float:o.vertical?"none":"left"});ul.css({position:"relative","list-style-type":"none","z-index":"1"});c.css({overflow:"hidden",position:"relative","z-index":"2",left:"0px"});var g=o.vertical?height(f):width(f);var h=g*itemLength;var j=g*v;f.css({width:f.width(),height:f.height()});ul.css(sizeCss,h+"px").css(animCss,-(curr*g));c.css(sizeCss,j+"px");if(o.btnPrev)$(o.btnPrev).click(function(){return go(curr-o.scroll)});if(o.btnNext)$(o.btnNext).click(function(){return go(curr+o.scroll)});if(o.btnGo)$.each(o.btnGo,function(i,a){$(a).click(function(){return go(o.circular?o.visible+i:i)})});if(o.mouseWheel&&c.mousewheel)c.mousewheel(function(e,d){return d>0?go(curr-o.scroll):go(curr+o.scroll)});if (o.auto)		TimeID=setInterval(function(){	go(curr + o.scroll);},o.auto+o.speed);if(o.onMouse){ul.bind("mouseover",function(){if(o.auto){clearInterval(TimeID);}}),ul.bind("mouseout",function(){if(o.auto){TimeID=setInterval(function(){go(curr+o.scroll);},o.auto+o.speed);}})}function vis(){return f.slice(curr).slice(0,v)};function go(a){if(!b){if(o.beforeStart)o.beforeStart.call(this,vis());if(o.circular){if(a<=o.start-v-1){ul.css(animCss,-((itemLength-(v*2))*g)+"px");curr=a==o.start-v-1?itemLength-(v*2)-1:itemLength-(v*2)-o.scroll}else if(a>=itemLength-v+1){ul.css(animCss,-((v)*g)+"px");curr=a==itemLength-v+1?v+1:v+o.scroll}else curr=a}else{if(a<0||a>itemLength-v)return;else curr=a}b=true;ul.animate(animCss=="left"?{left:-(curr*g)}:{top:-(curr*g)},o.speed,o.easing,function(){if(o.afterEnd)o.afterEnd.call(this,vis());b=false});if(!o.circular){$(o.btnPrev+","+o.btnNext).removeClass("disabled");$((curr-o.scroll<0&&o.btnPrev)||(curr+o.scroll>itemLength-v&&o.btnNext)||[]).addClass("disabled")}}return false}})};function css(a,b){return parseInt($.css(a[0],b))||0};function width(a){return a[0].offsetWidth+css(a,'marginLeft')+css(a,'marginRight')};function height(a){return a[0].offsetHeight+css(a,'marginTop')+css(a,'marginBottom')}})(jQuery);
//
//
// 



$(function(){
	 var full_height = function()

        {

            if($(window).height() > 590)

            {

               // if($('body').length > 0)
//
//                {
//
//                    $('.page-end').unbind().bind('click', function(){
//
//                        $("html, body").animate({ scrollTop: $('.foot-wrapper').offset().top }, 2000);
//
//                    }).css({cursor: 'pointer'});
//
//                }
/*
                $(window).bind('scroll', function(){

                    footer_lock();

                });

                footer_lock();
*/
            }          

        }

        full_height();

      //  $(window).resize(function(){
//
//            full_height();
//
//        });
//	var mHeadTop=$('.head-wrapper').offset().top

    //var $backToTopTxt="", $backToTopEle = $('').appendTo($("body"))

     //   .text($backToTopTxt).attr("title", $backToTopTxt).click(function() {
//
//      //      $("html, body").animate({ scrollTop:0 }, 1000);
//
//			
//
//    }), $backToTopFun = function() {	
//
//     //   var st = $(document).scrollTop(), winh = $(window).height();
////
////        (st > mHeadTop)? $backToTopEle.show(): $backToTopEle.hide();  		
////
////        if (!window.XMLHttpRequest) {
////
////            $backToTopEle.css("top", st + winh - 210); 
////
////        }
//
//		
//
//    };
//
// $(window).bind("scroll", $backToTopFun);

 //   $(function() { $backToTopFun();});
	
//	var $nav = $('.nav-bar'), navTop = $nav.offset().top, navH = $nav.outerHeight(),winTop_1=0,winWidth=$(window).width(), holder=jQuery('<div>');
//		$(window).on('scroll',function(){
//			var winTop_2 = $(window).scrollTop();
//			holder.css('height',navH);
//			
//			if(winTop_2>navTop && winWidth>980){
//				holder.show().insertBefore($nav);
//				$nav.addClass('fixed-nav');
//			}else{
//				holder.hide();
//				$nav.removeClass('fixed-nav');
//			}
//			
//			if(winTop_2>winTop_1 && winWidth>980){
//				$nav.removeClass('fixed-nav-appear');
//			}else if(winTop_2<winTop_1){
//				$nav.addClass('fixed-nav-appear');
//			}
//			winTop_1 = $(window).scrollTop();
//		})
	 
//tab		
//tabContainer('.tab-content-wrap','.tab-title','.tab-panel')      
   
});




$(document).ready(function(){
	//$('.company-data .data-item').each(function(index){
//		$(this).find('.number').attr('data-id','counter'+(index+1))
//		$(this).find('.number').attr('id','counter'+(index+1))
//		})
	/*$(".side-cate .side-cate-menu").children('li').each(function(){
		
						if($(this).find('ul').length>0){
							$(this).children('a').append("<div class='side-ico'></div>")
							$(this).children('ul').hide()
							}
						})	
					$(".side-cate .side-cate-menu").children('li').click(function() {
					
					var index = $(".side-cate .side-cate-menu").children('li').index(this);
					$.cookie("sidebarCurrent", index,{expires: 7},{ path: '/'});
					$(".side-cate .side-cate-menu").children('li').children('ul').hide();
					$(this).children('ul').show().addClass('active');
					$(".side-cate .side-cate-menu").children('li').removeClass('active');
					$(this).addClass('active');
					});
					if($.cookie("sidebarCurrent") != null) {
					var index = $.cookie("sidebarCurrent");
					$(".side-cate .side-cate-menu").children('li').eq(index).children('ul').show();
					$(".side-cate .side-cate-menu").children('li').eq(index).addClass('active');
					} else {
					 $(".side-cate .side-cate-menu").children('li').children('ul').hide();
					$(".side-cate .side-cate-menu").children('li').eq(0).children('ul').show();
					
					$(".side-cate .side-cate-menu").children('li').removeClass('active');
					$(".side-cate .side-cate-menu").children('li').eq(0).addClass('active');
					}*/
	/*侧栏产品分类*/
//	$('.side-widget .side-cate li').each(function(){
//
//		if($(this).find('ul').length>0){
// 
//			$(this).append("<span class='icon-cate icon-cate-down'></span>")
//
//			$(this).children('.icon-cate').click(function(e){
//
//							if($(this).parent('li').children('ul').is(':hidden')){
//
//								$(this).parent('li').children('ul').slideDown(100);
//
//									$(this).removeClass('icon-cate-down').addClass('icon-cate-up');
//
//								}else{
//
//									$(this).parent('li').children('ul').slideUp(100);
//
//									$(this).removeClass('icon-cate-up').addClass('icon-cate-down');
//
//									}
//
//									e.stopPropagation();
//
//							})
//
//			
//
//			}
//
//		})
		//if($('.side-widget .side-cate .nav-current').parents('ul').length>0 && $('.side-widget .side-cate .nav-current').find('ul').length>0) {
//		$('.side-widget .side-cate .nav-current').parents('ul').show()
//		$('.side-widget .side-cate .nav-current').children('ul').show()
//		$('.side-widget .side-cate .nav-current ').children('.icon-cate').removeClass('icon-cate-down').addClass('icon-cate-up');
//		}
//		 else if($('.side-widget .side-cate .nav-current').parents('ul').length>0 && $('.side-widget .side-cate .nav-current').find('ul').length<1){
//			 $('.side-widget .side-cate .nav-current').parents('ul').show()
//			}
//		 else if($('.side-widget .side-cate .nav-current').parents('ul').length<1 && $('.side-widget .side-cate .nav-current').find('ul').length>0){
//			$('.side-widget .side-cate .nav-current').children('ul').show()
//			$('.side-widget .side-cate .nav-current').children('.icon-cate').removeClass('icon-cate-down').addClass('icon-cate-up');
//			}
	//$('.faq-list li').each(function(){
//		if($(this).find('.faq-cont').length>0){
//			$(this).find('.faq-title b').addClass('faq-up')
//			$(this).find('.faq-title').click(function(){
//				if($(this).parent('li').find('.faq-cont').is(':hidden')){
//					$(this).parent('li').find('.faq-cont').slideDown();
//					$(this).find('b').removeClass('faq-down')
//					$(this).find('b').addClass('faq-up')
//					}else{
//						$(this).parent('li').find('.faq-cont').slideUp();
//					$(this).find('b').removeClass('faq-up')
//					$(this).find('b').addClass('faq-down')
//						}
//				})
//			}
//		})

		//$('.nav-bar ul,.product-list ul,.certificate-list ul,.video-list ul,.products-scroll-list ul,.gm-sep').contents().filter(function() {
//		return this.nodeType === 3;
//		}).remove();
//	
 
//containerItems('.foot-item-news','.news-slides',1,'.news-content','.container-item')
//	$('.news-slides').owlCarousel({
//		autoplay:true,
//		loop:true,
//		margin:0,
//		autoplayTimeout:30000,
//		smartSpeed:180,
//		lazyLoad:true,
//		dots: true,
//		nav: false,
//		items:1,
//		slideBy:1,
//	});	
// 

		if($('.image-additional ul li').length>1){
				$('.image-additional ul').owlCarousels({
					autoplay:false,
					loop:false,
					margin:0,
					autoplayTimeout:30000,
					smartSpeed:180,
					lazyLoad:true,
					mouseDrag:true,
					slideBy:1,
					responsive: {
								  0: {
									nav: false,
									dots: true,
									items:1,
								  },
								  769: {
									nav: true,
									dots: false,
									items:3,
									
								  }
								}
				});
			}
		else{
			$('.image-additional ul li').addClass('single')
			}
	
//$('.review-items').owlCarousel({
//					autoplay:true,
//					loop:true,
//					margin:0,
//					dots:  true,
//					autoplayTimeout:30000,
//					smartSpeed:180,
//					lazyLoad:true,
//					dots: true,
//						nav: false,
//					
//					responsive: {
//	                  0: {
//								
//						items:1,
//					slideBy:1
//									
//								  },
//					  641: {
//									 
//						items:2,
//					slideBy:2
//									
//								  },
//	                  769: {
//						 dots: false,
//						nav:true,
//						items:3,
//					slideBy:3,
//	                  }
//	                }
//					
//				});		
//				
//	$('.goods-items').owlCarousel({
//					autoplay:true,
//					loop:true,
//					margin:0,
//					dots:  true,
//					autoplayTimeout:30000,
//					smartSpeed:180,
//					lazyLoad:true,
//					
//					responsive: {
//	                  0: {
//						dots: true,
//						nav: false,
//						items:2,
//					slideBy:2
//	                  },
//					  641: {
//									 
//						items:3,
//					slideBy:3
//									
//								  },
//
//	                  769: {
//						dots: false,
//						nav:  true,
//						items:3,
//					slideBy:3,
//	                  }
//	                }
//					
//				});		
//
// $(".about-img").flexslider({
//		animation:"fade",
//		direction:"horizontal",
//		animationLoop:true,
//		slideshow:true,
//		slideshowSpeed:7000, 
//		animationSpeed: 600, 
//		directionNav:false,
//		controlNav:true,
//		touch: true 
//	});
// 

	/*$('.detail-panel,.main-product-item').find('img').parents('a').addClass('lightbox')
	$('.lightbox,.pd-inq a').lightbox();*/
	//$('.entry').find('img').parents('a').addClass('fancybox')
//	$("a.fancybox").fancybox();

	
//	$('.inquiry-form .form-item').each(function(index){
//		$(this).addClass('form-item'+(index+1))
//		})
  // var demo = $(".pd-inquiry-form,.ct-inquiry-form,.index-inquiry-form-wrap").Validform({
//      tiptype : 3,
//      showAllError : true,
//      ajaxPost : false
//   });
//   demo.addRule([
//	  {
//      ele : "input.form-input-email",
//      datatype : "e",
//      nullmsg:"Please enter a valid email address",
//      errormsg:"Please enter a valid email address"
//      }, {
//      ele : "input.form-input-name",
//      datatype : "*1-20",
//      nullmsg:"Please enter a valid user name",
//      errormsg:"Please enter a valid user name"
//      }, 
//	  {
//      ele : "input.form-input-capcha",
//      datatype : "*1-20",
//      nullmsg:"Please enter a valid identifying code",
//      errormsg:"Please enter a valid identifying code"			
//      }, 
//	  {
//      ele : "input.form-input-phone",
//      datatype : "m",
//      nullmsg:"Please enter a valid phone number",
//      errormsg:"Please enter a valid phone number"			
//      }
//   ])
})

//function tabContainer(container,title,panel){
//	$(container).each(function(){
//		$(this).find(title).each(function(){
//			if($(this).hasClass('current')){
//			j=$(this).index();
//			$(this).parents(container).find(panel).eq(j).removeClass('disabled')
//			}
//			$(this).click(function(){
//			i=$(this).index();
//			$(this).addClass('current').siblings().removeClass('current');
//			$(this).parents(container).find(panel).eq(i).show();
//			$(this).parents(container).find(panel).not($(this).parents(container).find(panel).eq(i)).hide();
//    	})   
//			})
//		})
//	 
//	}
//			
//function mobileTabContainer(container,title,panel,titleSpan,panelContent){
//	$(container).each(function(){
//		 if($(this).find(title).length>0 && $(this).find(panel).length>0){
//			  $(this).append('<div class="mobile-tab-items"></div>')
//					 var mobileTabItem='<div class="mobile-tab-item"><h2 class="mobile-tab-title"></h2><div class="mobile-tab-panel"></div></div>'
//					 $(this).find(title).each(function(){
//						$(this).parents(container).find('.mobile-tab-items').append(mobileTabItem)
//						 })
//		 }
//		 var mobileTabTitle=$(this).find('.mobile-tab-items .mobile-tab-title')
//					var mobileTabPanel=$(this).find('.mobile-tab-items .mobile-tab-panel')
//					for(var i=0;i<$(this).find(title).length;i++){
//						 $(this).find(title).eq(i).find(titleSpan).clone().appendTo(mobileTabTitle.eq(i))
//						 $(this).find(panel).eq(i).find(panelContent).clone().appendTo(mobileTabPanel.eq(i))
//						}
//	})
//	
//	}
//function picturesShow(container,picturesItem,length){	
//	var containerWidth=$(container).width()
//	var itemCurrentWidth=((1-1/8*(length-1))*100)+"%"
//	var itemWidth=(1/8*100)+"%"
//	$(container).find(picturesItem).css('width',itemWidth)
//	$(container).find(picturesItem).eq(0).addClass('current').css('width',itemCurrentWidth)
//	$(container).find(picturesItem).find('.item-wrap').css('width',containerWidth*(1-1/8*(length-1)) )
//	$(container).find(picturesItem).each(function(){
//		$(this).click(function(){
//			$(this).addClass('current').stop().animate({'width':itemCurrentWidth},600)
//			$(this).siblings().removeClass('current').stop().animate({'width':itemWidth},300)
//			 
//			})
//	})
//	}
//function containerItems(container,containerSlideName,itemDisplayLength,containerName,cItem){
//	$(container).each(function(){
//	$(this).find(containerName).hide()
//	var itemLength=$(this).find(containerName).find(cItem).size()
//	for(var i=0;i<(itemLength/itemDisplayLength);i++){
//	$(this).find(containerSlideName).append("<div class='slide-item-cont'></div>")
//	}		
//	$(this).find(containerSlideName).find('.slide-item-cont').each(function(){
//		var itemContIndex=parseInt($(this).index())
//		if(itemContIndex>0){
//			var itemIndex=itemContIndex*itemDisplayLength;
//			var current=$(this).parents(containerSlideName).find('.slide-item-cont').eq(itemContIndex);
//		 	for(var i=0;i<itemDisplayLength;i++){
//				var move=$(this).parents(container).find(containerName).find(cItem).eq(itemIndex+i);
//				move.clone().appendTo(current);
//			 	}
//			}
//		else{
//			for(var i=0;i<itemDisplayLength;i++){
//				var move=$(this).parents(container).find(containerName).find(cItem).eq(i);
//				move.clone().appendTo($(this).parents(containerSlideName).find('.slide-item-cont').eq(0));
//			 	}
//			}	
//		
//		})	
//$(this).find(containerSlideName).owlCarousel({
//		autoplay:true,
//		loop:true,
//		margin:0,
//		autoplayTimeout:30000,
//		smartSpeed:1000,
//		lazyLoad:true,
//		items:1,
//		slideBy:1,
//		dots: true,
//		nav: false,
//		 
//	})
//		
//})
//		
//}
//
//$(function(){
//	$('.search-toggle').on('click',function(){
//		var hdSearch=$(this).parents('.head-search');
//		if(!hdSearch.hasClass('head-search-show')){
//			hdSearch.addClass('head-search-show');
//			$(this).prop('title','关闭');
//		}
//		else{
//			hdSearch.removeClass('head-search-show');
//			$(this).prop('title','');
//		}
//	})
//	$('.head-search').on('click',function(e){
//		e.stopPropagation();
//	})
//	$(document).on('click',function(){
//			$('.head-search').removeClass('head-search-show');
//			$('.head-search .search-toggle').prop('title','');
//	})
//})
//$(function(){
//if (!(/msie [6|7|8|9]/i.test(navigator.userAgent))){
//	var wow = new WOW({
//	    boxClass: 'wow',
//	    animateClass: 'animated',
//	    offset: 0,
//	    mobile: false,
//	    live: true
//	});
//	wow.init();
//};
//})


//function decrease(item,time){
//	var i=0;
//	var j=item.length;
//	item.each(function(){
//	 i++
//	 j--
//	 var ii=(i-1)
//	 var jj=time*j
//	item.eq(ii).attr('data-wow-delay',jj+'s')
//	 })
//	}
//function add(item,time){
//	item.each(function(index){
//	$(this).attr('data-wow-delay',(index*time)+'s')
//	 })
//	}
//$(function(){
//	decrease( $('.product-items .product-item'),.15)
//	decrease( $('.recent-news-items .recent-news-item'),.15)
//	add( $('.review-items .review-item'),.1)
//	})