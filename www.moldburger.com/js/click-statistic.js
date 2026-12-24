(function () {
    var TYPE_TEL = 1;
    var TYPE_EMAIL = 2;
    var TYPE_SMS = 3;
    var TYPE_WHATSAPP = 10;
    var TYPE_SKYPE = 11;
    var TYPE_TEAMS = 12;
    var TYPE_FACEBOOK = 20;
    var TYPE_TWITTER = 21;
    var TYPE_INSTAGRAM = 22;
    var TYPE_LINKEDIN = 23;
    var TYPE_YOUTUBE = 24;
    var TYPE_TIKTOK = 25;
    var TYPE_PINTEREST = 26;
    var TYPE_VK = 27;
    var TYPE_TELEGRAM = 28;
    var TYPE_WECHAT = 29;
    var TYPE_WEIBO = 30;
    var TYPE_REDDIT = 31;
    var TYPE_LINE = 32;
    var TYPE_CONTACT_OTHER = 99;
    var TYPE_SOCIAL_OTHER = 100;

    var SOCIAL_MAP = [
        { domains: ['facebook.com', 'fb.com'], type: TYPE_FACEBOOK },
        { domains: ['twitter.com', 'x.com'], type: TYPE_TWITTER },
        { domains: ['instagram.com'], type: TYPE_INSTAGRAM },
        { domains: ['linkedin.com'], type: TYPE_LINKEDIN },
        { domains: ['youtube.com', 'youtu.be'], type: TYPE_YOUTUBE },
        { domains: ['tiktok.com'], type: TYPE_TIKTOK },
        { domains: ['pinterest.com'], type: TYPE_PINTEREST },
        { domains: ['vk.com'], type: TYPE_VK },
        { domains: ['t.me', 'telegram.org'], type: TYPE_TELEGRAM },
        { domains: ['wechat.com'], type: TYPE_WECHAT },
        { domains: ['weibo.com'], type: TYPE_WEIBO },
        { domains: ['reddit.com'], type: TYPE_REDDIT },
        { domains: ['line.me'], type: TYPE_LINE },
        { domains: ['wa.me', 'whatsapp.com', 'api.whatsapp.com'], type: TYPE_WHATSAPP }
    ];

    var A2A_CLASS_MAP = [
        { cls: 'a2a_button_facebook', type: TYPE_FACEBOOK },
        { cls: 'a2a_button_x', type: TYPE_TWITTER },
        { cls: 'a2a_button_twitter', type: TYPE_TWITTER },
        { cls: 'a2a_button_whatsapp', type: TYPE_WHATSAPP },
        { cls: 'a2a_button_pinterest', type: TYPE_PINTEREST },
        { cls: 'a2a_button_linkedin', type: TYPE_LINKEDIN },
        { cls: 'a2a_button_instagram', type: TYPE_INSTAGRAM },
        { cls: 'a2a_button_youtube', type: TYPE_YOUTUBE },
        { cls: 'a2a_button_tiktok', type: TYPE_TIKTOK },
        { cls: 'a2a_button_telegram', type: TYPE_TELEGRAM },
        { cls: 'a2a_button_vk', type: TYPE_VK },
        { cls: 'a2a_button_wechat', type: TYPE_WECHAT },
        { cls: 'a2a_button_weibo', type: TYPE_WEIBO },
        { cls: 'a2a_button_reddit', type: TYPE_REDDIT },
        { cls: 'a2a_button_line', type: TYPE_LINE },
        { cls: 'a2a_button_skype', type: TYPE_SKYPE },
        { cls: 'a2a_button_teams', type: TYPE_TEAMS }
    ];

    var CONTACT_PROTOCOLS = ['tel:', 'mailto:', 'sms:'];

    var STAT_URL = window.CLICK_STAT_URL || '/AjaxClickStatistic.ashx';

    function getHost(url) {
        try { return new URL(url, location.href).hostname.toLowerCase(); } catch (e) { return ''; }
    }

    function matchSocial(host) {
        for (var i = 0; i < SOCIAL_MAP.length; i++) {
            var item = SOCIAL_MAP[i];
            for (var j = 0; j < item.domains.length; j++) {
                var d = item.domains[j];
                if (host === d || host.slice(-(d.length + 1)) === '.' + d) return item.type;
            }
        }
        return 0;
    }

    function matchA2A(a) {
        var cls = (a.className || '').toLowerCase();
        if (!cls) return 0;
        for (var i = 0; i < A2A_CLASS_MAP.length; i++) {
            if (cls.indexOf(A2A_CLASS_MAP[i].cls) > -1) return A2A_CLASS_MAP[i].type;
        }
        return 0;
    }

    function isContactProto(url) {
        var low = (url || '').toLowerCase();
        return CONTACT_PROTOCOLS.some(function (p) { return low.indexOf(p) === 0; });
    }

    function hasEmailText(a) {
        var text = (a.textContent || '').trim();
        return /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/.test(text);
    }

    function shouldTrack(a) {
        var explicit = a.getAttribute('data-track');
        if (explicit === 'false') return false;

        var href = a.getAttribute('href') || '';
        if (!href || href === '#' || href.indexOf('javascript:') === 0) return false;

        if (matchA2A(a)) return true;

        if (isContactProto(href)) return true;

        if (hasEmailText(a)) return true;

        if (matchSocial(getHost(href))) return true;

        var cls = (a.className || '').toLowerCase();
        if (/\b(social|share|wechat|whatsapp|follow)\b/.test(cls)) return true;
        if (/\b(contact|phone|email|mail)\b/.test(cls)) return true;
        if (a.querySelector('i.fa-phone, i.fa-envelope, .icon-phone, .icon-mail')) return true;

        return false;
    }

    function typeOf(a) {
        var explicit = a.getAttribute('data-track');
        if (explicit) {
            var n = parseInt(explicit, 10);
            if (!isNaN(n)) return n;
        }

        var a2aType = matchA2A(a);
        if (a2aType) return a2aType;

        var href = (a.getAttribute('href') || '').toLowerCase();
        var cls = (a.className || '').toLowerCase();

        if (href.indexOf('tel:') === 0) return TYPE_TEL;
        if (href.indexOf('sms:') === 0) return TYPE_SMS;
        if (href.indexOf('mailto:') === 0) return TYPE_EMAIL;

        if (hasEmailText(a)) return TYPE_EMAIL;


        if (href.indexOf('skype:') === 0 || /teams\.microsoft\.com|teams\.live\.com/.test(href)) return TYPE_TEAMS;
        if (/\bskype\b/.test(cls)) return TYPE_SKYPE;
        if (/\bteams\b/.test(cls)) return TYPE_TEAMS;

        var socialType = matchSocial(getHost(href));
        if (socialType) return socialType;

        if (/\b(social|share|follow|wechat|whatsapp)\b/.test(cls)) return TYPE_SOCIAL_OTHER;
        if (/\b(contact|phone|email|mail)\b/.test(cls)) return TYPE_CONTACT_OTHER;
        if (a.querySelector('i.fa-phone, i.fa-envelope, .icon-phone, .icon-mail')) return TYPE_CONTACT_OTHER;

        return 0;
    }

    function report(typeCode) {
        var payload = {
            Action: 'AddClickStatistic',
            Type: typeCode
        };

        var body = Object.keys(payload).map(function (k) {
            return encodeURIComponent(k) + '=' + encodeURIComponent(payload[k]);
        }).join('&');

        try {
            if (navigator.sendBeacon) {
                var blob = new Blob([body], { type: 'application/x-www-form-urlencoded' });
                navigator.sendBeacon(STAT_URL, blob);
            } else {
                var xhr = new XMLHttpRequest();
                xhr.open('POST', STAT_URL, true);
                xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
                xhr.send(body);
            }
        } catch (e) { }
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a) return;
        if (!shouldTrack(a)) return;

        var typeCode = typeOf(a);
        if (!typeCode) return;

        report(typeCode);
    }, true);
})();