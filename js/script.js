console.log("document ready");
console.log($(window).width());
console.log($(window).height());

$(".Intro").one("click", function () {
  $(".Click").hide();

  $(".Scene2")
    .delay(2000)
    .fadeIn(600, function () {
      setTimeout(function () {
        $(".Effect").show();
        $(".Effect").addClass("active");

        // 함성 소리 재생
        $(".Cheer")[0].volume = 0.7;
        $(".Cheer")[0]
          .play()
          .catch(function (error) {
            console.log("음원 재생 실패:", error);
          });

        setTimeout(function () {
          $(".Webpage").show();
          $(".Intro").remove();

          // 메인 화면 등장 후 팔 올라오기
          setTimeout(function () {
            $(".Arm").addClass("active");

            // 마지막 팔이 올라오면 함성 소리 정지
            $(".Arm4").one("animationend", function () {
              $(".Cheer")[0].pause();
            });

            // 확성기 등장
            setTimeout(function () {
              $(".Megaphone").one("animationend", function () {
                $(this).removeClass("active");
                $(this).addClass("finish");
              });

              $(".Megaphone").addClass("active");
            }, 1200);
          }, 100);
        }, 2000);
      }, 2000);
    });
});

$(".Megaphone").one("click", function () {
  $(".Bigtitle").addClass("active");
  $(".Noise").addClass("active");

  $(".Bigtitle").one("animationend", function () {
    setTimeout(function () {
      // 게임 정보 등장
      $(".Infor").show();

      // 깃발 펄럭임 시작
      $(".Flag").addClass("wave");
    }, 2000);
  });
});
