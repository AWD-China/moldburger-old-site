//首页提交邮箱
var zzz = 0;
function IndexAddEmail(t, y) {
    if ($("#inquiry").val() == "") {
        alert(t);
        $("#inquiry").focus();
        return false;
    } else {
        var myreg = /^[\w!#$%&'*+/=?^_`{|}~-]+(?:\.[\w!#$%&'*+/=?^_`{|}~-]+)*@(?:[\w](?:[\w-]*[\w])?\.)+[\w](?:[\w-]*[\w])?/;
        if (!myreg.test($("#inquiry").val())) {
            alert(t);
            $("#inquiry").focus();
            return false;
        }
    }
    if (zzz == 1) { alert(y); return false; }
    zzz = 1;
    var strName, strTitle, strCompany, strTel, strEmail, strContent, strYzm;
    strName = "-";
    strTitle = "I'd like samples and price lists of your company.";
    strCompany = "-";
    strTel = "-";
    strEmail = $("#inquiry").val();
    strContent = "-";
    strYzm = "-";

    var timer2 = setTimeout("timerli()", 5000);

    SendBook(strName, strTitle, strCompany, strTel, strEmail, strContent, strYzm);
}


var ttt = 0;
function SendBook(strName, strTitle, strCompany, strTel, strEmail, strContent, strYzm) {
    try {
        var url = window.location.pathname;
        $.ajax({
            type: "POST",
            url: "/AjaxData.ashx",
            data: "Action=AddBook&Type=NewBook&Name=" + encodeURIComponent(strName) + "&Title=" + encodeURIComponent(strTitle) + "&Company=" + encodeURIComponent(strCompany)
                + "&Tel=" + encodeURIComponent(strTel) + "&Url=" + encodeURIComponent(url) + "&Email=" + encodeURIComponent(strEmail) + "&Content=" + encodeURIComponent(strContent) + "&Code=" + encodeURIComponent(strYzm),
            success: function (ret) {
                if (strTitle == "I'd like samples and price lists of your company.") {
                    alert(ret);
                    resetIndex();
                }
                else {
                    if (ret == "200") {
                        window.location.href = "/thank.html";
                        reset();
                    }
                    else {
                        alert(ret);
                    }
                    
                }
            }
        });
    }
    catch (ex) { alert("Erro" + ex); }
}


function SendBook_New(ProID, strName, strTitle, strCompany, strTel, strEmail, strContent, strYzm) {
    try {
        var url = window.location.pathname;
        $.ajax({
            type: "POST",
            url: "/AjaxData.ashx",
            data: "Action=AddBook&Type=NewBook&ProID=" + encodeURIComponent(ProID) + "&Name=" + encodeURIComponent(strName) + "&Title=" + encodeURIComponent(strTitle) + "&Company=" + encodeURIComponent(strCompany)
                + "&Tel=" + encodeURIComponent(strTel) + "&Url=" + encodeURIComponent(url) + "&Email=" + encodeURIComponent(strEmail) + "&Content=" + encodeURIComponent(strContent),
            success: function (ret) {
                if (ret == "200") {
                    window.location.href = "/thank.html";
                    reset();
                }
                else {
                    alert(ret);
                }
            }
        });
    }
    catch (ex) { alert("Erro" + ex); }
}
function timerli() { zzz = 0; } //重置时间

//重置
function resetIndex() {
    $("#inquiry").val("");
}
function reset() {
    $("#title").val("");
    $("#Company").val("");
    $("#Email").val("");
    $("#name").val("");
    $("#tel").val("");
    $("#content").val("");
    $("#code").val("");
}
function ReGetVerifyCode(myIMG) {
    MM_findObj(myIMG).src = "/VerifyCodeImg.aspx?ID=" + MM_GetTime();
}
function MM_findObj(n, d) {
    var p, i, x; if (!d) d = document; if ((p = n.indexOf("?")) > 0 && parent.frames.length) {
        d = parent.frames[n.substring(p + 1)].document; n = n.substring(0, p);
    }
    if (!(x = d[n]) && d.all) x = d.all[n]; for (i = 0; !x && i < d.forms.length; i++) x = d.forms[i][n];
    for (i = 0; !x && d.layers && i < d.layers.length; i++) x = MM_findObj(n, d.layers[i].document);
    if (!x && d.getElementById) x = d.getElementById(n); return x;
}
function MM_GetTime() {
    var d = new Date();
    return d.getTime();
}