//------------------------------تعریف تابع بررسی ورود کاربر-------------------------

function login() {
  //---------------تعریف متغیر های مورد نیاز و اتصال تگ ها به فایل جاوااسکریپت-------------------------
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");
  const loginBtn = document.getElementById("loginBtn");

  //------------------------------دریافت مقدار از کاربر------------------------

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  //-----------------------------بررسی خالی بودن نام کاربری یا رمز عبور
  if (!username || !password) {
    message.innerText = "وارد کردن نام کاربری و رمز عبور الزامی است";
    message.style.color = "red";
    return;
  }
  //----------------------------------------غیرفعال کردن دکمه ورود  برای بررسی ----------
  loginBtn.disabled = true;
  message.innerText = ".... در حال بررسی ";
  message.style.color = "black";
  //-----------------------------------------------------Fetch for get API---------------
  fetch("https://fakestoreapi.com/users")
    .then((Response) => {
      //----------------------   بررسی ارتباط با منبع داده و تبدیل به فایل جیسون-------------
      if (!Response.ok) {
        throw new Error("Server Error");
      }
      return Response.json();
    })
    .then((users) => {
      //-----------------------------------------بررسی همزمان نام کاربری و رمز عبور-----------------
      const user = users.find(
        (u) => u.username === username && u.password === password
      );
      //------------------------------------اگر نام کاربری وجود داشت اجازه ورود به صفحه اصلی صادر شود------
      if (user) {
        message.innerText = ` ${user.name.firstname}  خوش آمدید  `;
        message.style.color = "green";
        //----------------------------------تبدیل نام کاربری بصورت رشته در فایل جیسون برای انتقال به صفحه دیگر
        localStorage.setItem("username", JSON.stringify(user.name.firstname));

        //------------------------------------تاخیر یک ثانیه ای و رفتن به صقحه اصلی-----------------------
        setTimeout(() => {
          window.location.href = "main.html";
        }, 1000);
        //----------------------------------در صورت تطابق به صحفه ثبت نام هدایت شود-------------------
      } else {
        message.innerText =
          " کاربری با این مشخصات وجود ندارد . انتقال به ثبت نام ...";
        message.style.color = "#FFA000";
        setTimeout(() => {
          window.location.href = "register.html";
        }, 2000);
      }

      //--------------------------مدیریت خطا ها----------------------
    })
    .catch((error) => {
      message.innerText = "خطا در ارتباط با سرور";
      message.style.color = "red";
    })
    //-----------------------------------------------فعال کردن دکمه ورود در هر شرایطی -----------------
    .finally(() => {
      loginBtn.disabled = false;
    });
}
