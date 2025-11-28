// ---------------- FRONT END ------------------- //

const title = document.getElementById("title");
const signUpTitle = document.getElementById("signUpTitle");
const loginAndSignup = document.getElementById("loginAndSignup");
const RegisterAndLogin = document.getElementById("RegisterAndLogin");

let changeMode = 0; 
let isAnimating = false;

loginAndSignup.addEventListener("click", () => {

    removeWarning();

    // ------- BACK TO DEFAULT ------- //
    divPhone.classList.replace("hide", "show");
    divOTP.classList.replace("hide", "show");

    divFirstName.classList.replace("show", "hide");
    divLastName.classList.replace("show", "hide");

    divPin.classList.replace("show", "hide");
    divPinCon.classList.replace("show", "hide");

    // ------- CLEAR INPUT ------- //
    phone.value = "";
    otp.value = "";
    firstname.value = "";
    lastname.value = "";
    pin.value = "";
    pincon.value = "";
    phone.disabled = false;
    phone.classList.remove("filled");
    pin.required = true;
    pincon.required = true;

    if(isAnimating) return;
    isAnimating = true;
    changeMode++;

    // ------- LOGIN ------- //
    if(changeMode === 1){ 
        title.textContent = "Welcome Back";
        title.style.animation = "none";
        void title.offsetWidth;
        title.style.animation = "flip 1.5s forwards";

        signUpTitle.textContent = "Log In";
        loginAndSignup.textContent = "Go back to register";
        RegisterAndLogin.textContent = "Log In";
    }    
    // ------- REGISTER ------- //
    else if(changeMode === 2){ 
        title.textContent = "CAFETERIA";
        title.style.animation = "none";
        void title.offsetWidth;
        title.style.animation = "flipBack 1.5s forwards";

        signUpTitle.textContent = "Sign Up";
        loginAndSignup.textContent = "Go back to login";
        RegisterAndLogin.textContent = "Next";

        changeMode = 0;
    }

    setTimeout(() => { isAnimating = false; }, 2000);
});
// ----------------------------------------------------------------------------------//

// ---------------- BACK END -------------------- //

// ------- INPUT ELEMENTS ------- //
const firstname = document.getElementById("firstname");
const lastname = document.getElementById("lastname");
const phone = document.getElementById("phone");
const otp = document.getElementById("otp");
const SendOTP = document.getElementById("SendOTP");
const SignUpOrLogin = document.getElementById("RegisterAndLogin");
const reset = document.getElementById("reset");
const pin = document.getElementById("pin");
const pincon = document.getElementById("pincon");
const checkbox = document.getElementById("checkbox");
const dateY = document.getElementById("dateY");
const dateM = document.getElementById("dateM");
const dateD = document.getElementById("dateD");
const gender = document.getElementById("gender");
const male = document.getElementById("male");
const female = document.getElementById("female");
const others = document.getElementById("others");

// ------- ERRORR WARNING ------- //
const firstErr = document.getElementById("firstnameError");
const lastErr = document.getElementById("lastnameError");
const phoneErr = document.getElementById("phoneError");
const otpErr = document.getElementById("otpError");
const buttomErr = document.getElementById("buttomError");
const pinErr = document.getElementById("pinError");
const pinconErr = document.getElementById("pinconError");
const dateErr = document.getElementById("dateError");
const genderErr = document.getElementById("genderError");

// ------- UI ELEMENTS ------- //
const divFirstName = document.getElementById("divFirstName");
const divLastName = document.getElementById("divLastName");
const divPhone = document.getElementById("divPhone");
const divOTP = document.getElementById("divOTP");
const divPin = document.getElementById("divPin");
const divPinCon = document.getElementById("divPinCon");
const divDate = document.getElementById("divDate");
const divGender = document.getElementById("divGender");
const divGenderOptions = document.getElementById("genderOptions");

let Phone = "";
let OTP = "";
let Random = null;
let phoneTempo = ""; // 
let Step = 1;
let Fullname = "";
// ----------- SEND OTP ------------- //
SendOTP.onclick = function(event){
    event.preventDefault();
    Step = 1;

    Phone = phone.value.trim();

    removeWarning();

    if(!Phone){phoneErr.textContent = "Please fill out your phone number!"; return;}
    if(Phone.length < 6){phoneErr.textContent = "Please input like a real one!"; return;}
 
    buttomErr.textContent = "";

    // --- LOCK PHONE NUMBER TO PREVENT EDITTING --- //
    phone.classList.add("filled");
    phone.disabled = true;

    // --- RANDOM OTP ---
    Random = String(Math.floor(100000 + Math.random() * 900000));
    console.log("DEBUG OTP (for dev):", Random);
    alert("Your OTP: " + Random);
};

// ------- PREVENT SPAMMING ELEMENTS ------- //
let attemptPin = 0;
let isBlocked;

// ----------- SUBMIT BUTTON ------------ //
SignUpOrLogin.onclick = function(event){
    event.preventDefault();
    
    const fname = firstname.value.trim()
    const lname = lastname.value.trim();    
    const fullname = (fname + " " + lname).trim();

    // -------- STEP 1 -------- //
    if(Step === 1){

        OTP = otp.value.trim();
        Phone = phone.value.trim();

        if(!Phone){ phoneErr.textContent = "Please fill out your phone number!"; return; }
        if(!OTP){ otpErr.textContent = "Please input OTP!";  return;}
        if(OTP !== Random){
            otpErr.textContent = "Incorrect OTP!";
            phone.disabled = false;
            return;
        }
        let users = JSON.parse(localStorage.getItem("user")) || [];

        // ------- SIGN UP MODE ------- //
        if(changeMode === 0){

            // ------- CHECK DUPLICATE PHONE ------- // 
            if(users.some(u => u.phone === Phone)){
                buttomErr.style.color = "red";
                buttomErr.textContent = ("Phone number already exists!");
                otp.value = "";
                phone.classList.remove("filled");
                phone.disabled = false;
                return;
            } else{
                Step = 2;
                setTimeout(() => {
                    otpErr.style.color = "green";
                    otpErr.textContent = "OTP correct!";
                    setTimeout(() => {
                        otpErr.textContent = "";
                    }, 1500);
                }, 1000);
            }
            buttomErr.textContent = "";
            firstErr.textContent =  "";
            lastErr.textContent = "";
            
            setTimeout(() => {
            buttomErr.style.color = "green";
            buttomErr.textContent = "OTP correct!";
                setTimeout(() => {
                    buttomErr.textContent = "";
                // ------- SHOW NAME NAME INPUT ------- //
                divFirstName.classList.replace("hide", "show");
                divLastName.classList.replace("hide", "show");

                // ------- HIDE PHONE + OTP ------- //
                divPhone.classList.replace("show", "hide");
                divOTP.classList.replace("show", "hide");
                RegisterAndLogin.textContent = "Next";
                }, 1500);
            }, 1000);
            return;
        }

        // ------- LOGIN MODE ------- //
        if (changeMode === 1) {

            if(attemptPin > 3){isBlocked = true;}

            // ------- STOP SPAMMING ATTEMPTS ------- //
            if(isBlocked){
                RegisterAndLogin.disabled = true;
                pin.disabled = true;
                pin.value = "";
                let timeLeft = 10;
                countdownInterval = setInterval(() => {
                    timeLeft--;
                    buttomErr.style.color = "red";
                    buttomErr.textContent = `Too many attempts! Wait ${timeLeft}s...`;

                    if (timeLeft <= 0) {
                        clearInterval(countdownInterval);
                        // Reset everything
                        isBlocked = false;
                        attemptPin = 4;
                        buttomErr.style.color = "green";
                        buttomErr.textContent = "You can try again now!";
                        RegisterAndLogin.disabled = false;
                        pin.disabled = false;
                    }
                }, 1000);
                return;
            }
            else{
                // ------- CHECK IF PHONE EXISTS ------- //            
                const user = users.find(u => u.phone === Phone);
                if (!user) {
                    buttomErr.style.color = "red";
                    buttomErr.textContent = "Phone not registered!";
                    phone.disabled = false;
                    otp.value = "";
                    return;
                }

                // -------- SHOW PIN IF EXISTS -------
                if(user.userpin){ // user has PIN
                    setTimeout(() => {
                        setTimeout(() => {
                            divPhone.classList.replace("show", "hide");
                            divOTP.classList.replace("show", "hide");
                            divPin.classList.replace("hide", "show");
                            SignUpOrLogin.textContent = "Confirm";
                        }, 1500);
                    }, 1000);

                    if(pin.value === user.userpin){

                        localStorage.setItem("currentUser", JSON.stringify(user));

                        buttomErr.style.color = "green";
                        buttomErr.textContent = "Login successful!";

                        setTimeout(() => {
                            window.location.href = "homepage.html";
                            buttomErr.textContent = "";
                        }, 1500);

                        phone.value = "";
                        otp.value = "";
                        pin.value = "";
                        attemptPin = 0;

                    } 
                    else  if(pin.value.length !== 0 && user.userpin.length !== 0){
                        if(pin.value.length >= 6 && user.userpin.length >= 6){
                            if(pin.value !== user.userpin){
                                pin.style.color = "red";
                                buttomErr.style.color = "red";
                                buttomErr.textContent = "PIN Incorrect!";
                                attemptPin++;
                            }
                        }
                    };
                } 
                else { // user has no PIN
                    setTimeout(() => {
                        buttomErr.style.color = "green";
                        buttomErr.textContent = "Login successful!";
                        setTimeout(() => {
                            localStorage.setItem("currentUser", JSON.stringify(user));
                            buttomErr.textContent = "";
                            window.location.href = "homepage.html";
                            phone.value = "";
                            otp.value = "";                        
                        }, 1500);
                    }, 1000);
                }
            }
        }
    }

    // -------- STEP 2 (finish signup) -------- //
    if(Step === 2 && changeMode === 0){

        removeWarning();
        if(!fname && !lname){
            firstErr.textContent = "Please fill out your first name!";
            lastErr.textContent = "Please fill out your last name!";return;}
        if(!fname){
            firstErr.textContent = "Please fill out your first name!"; return;}
        if (!lname){ lastErr.textContent = "Please fill out your last name!"; return;}
           
        // ------ CLEAR BAD NAME ------- // 
        if(isBadUsername(fname, lname)){
            buttomErr.style.color = "red";
            buttomErr.textContent = "Bad username!";
            return;
        }
        else{
            Fullname = fullname;

            // ------- SHOW PIN ------- //
            divPin.classList.replace("hide", "show");
            divPinCon.classList.replace("hide", "show");

            // ------- HIDE NAME ------- //
            divFirstName.classList.replace("show", "hide");
            divLastName.classList.replace("show", "hide");

            // ------- HIDE NEXT BTN & SIGNIN-UP ------- //
            RegisterAndLogin.classList.replace("show", "hide");
            loginAndSignup.classList.replace("show", "hide");

            // ------- TITLE ------- //
            signUpTitle.textContent = "2-FA";
            buttomErr.style.color = "red";
            buttomErr.textContent = "Enter 6 digits";

            // ------- SHOW SKIP-CONFIRM ------- //
            skip.classList.replace("hide", "show");
            confirM.classList.replace("hide", "show");
            return;
        }
    }
};

//------------------------------------------------------------------------------------//

// ------- BAD NAME LIST ------- //
function isBadUsername(fname, lname){
    const badWords = ["ach", "admin", "asshole", "ahdog", "ahlpb", "ahlop",
         "bitch", "butt", "badweb",
         "cum", "cock", "coock", "chke", "chhke", "chkut", "chhkut", "condom", "corpse", "carl",
         "dick",
         "fuck", "fk", "freefire",
         "gay",
         "hitler", "homeless", "houseless", "hentai",
         "juii",
         "kakweb", "kakdeveloper", "kdor", "kdit", "kduy", "kidnap", "kdmv", "kingrama","kutt",
         "landofsmile", "landmine", "lesbian",
         "meahg", "mray", "mh", "mobilelegend",
         "ngab", "naked", "nigar", "nicga", "niggar", "nigger", "noob", "negan",
         "porn", "penis", "pussy", "ptt",
         "rape", 
         "shit", "sex", "siam", "slave", "sigme",
         "thai", "trangander", "transgender",
         "uselessweb", 
         "vaiknea",
         "xnxx"
                    
    ];
    const Name = (fname + lname).toLowerCase();
    return badWords.some(bad => Name.includes(bad));
}

// ------- RESET INPUT ------- //
reset.onclick = function(){
    if(Step === 1){
        phone.value = "";
        otp.value = "";
        phone.disabled = false;
        phone.classList.remove("filled");
        phoneErr.textContent = "";
        otpErr.textContent = "";
        buttomErr.textContent = "";
    }else if (Step === 2){
        firstname.value = "";
        lastname.value = "";
        firstErr.textContent = "";
        lastErr.textContent = "";
        buttomErr.textContent = "";
    }
    pin.value = "";
    pincon.value = "";
    date.value = "";
    if(phone.value === "0000"){
        localStorage.removeItem("user");
    }
}

// ------- CHANGE HTML BY TAPPING ------- //
const mode = document.getElementById("title");
let tap = 0;
mode.onclick = function(){
    tap++;
    if(tap === 5){
        tap = 0;
        window.location.href = "admin.html"; // ------- homepage ------- //
    }
}

// ------- REMOVE WARNING BY TAPPING ------- //
firstname.addEventListener("click", tapToRemove);
lastname.addEventListener("click", tapToRemove);

function tapToRemove() {
    firstErr.textContent = "";
    lastErr.textContent = "";
}
// ------- REMOVE WARNING BY CHANGING MODE ------- //
function removeWarning(){
    phoneErr.textContent = "";
    otpErr.textContent = "";
    firstErr.textContent = "";
    lastErr.textContent = "";
    buttomErr.textContent = "";
}

// ------- NUMBER ONLY ------- //
otp.addEventListener("input", () => {
    otp.value = otp.value.replace(/\D/g, "");
    if (otp.value.length > 6) {
        otp.value = otp.value.slice(0, 6); 
    }
});
phone.addEventListener("input", () => {
    phone.value = phone.value.replace(/\D/g, "");
});

// ------- LETTER-ONLY ------- //
firstname.addEventListener("input", () => {
    firstname.value = firstname.value.replace(/[^a-zA-Z\s]/g, "");
});

lastname.addEventListener("input", () => {
    lastname.value = lastname.value.replace(/[^a-zA-Z\s]/g, "");
});
// ------- PIN ------- //
pin.addEventListener("input", handlePinInput);
pincon.addEventListener("input", handlePinInput);
let match;

function handlePinInput(){
    pin.style.color = "green";
    pincon.style.color = "green";
    buttomErr.textContent = "";
    match = false;
    
    if(pin.value.length === 0 && pincon.value.length === 0){
        buttomErr.style.color = "red";
        buttomErr.textContent = "Enter 6 digits";
    }

    if (pin.value.length > 6) pin.value = pin.value.slice(0, 6);
    if (pincon.value.length > 6) pincon.value = pincon.value.slice(0, 6);
    
    if(pin.value === pincon.value){
        if(pin.value.length !== 0 && pincon.value.length !== 0){
            buttomErr.style.color = "green";
            buttomErr.textContent = "PIN matched ✔";
            match = true;
        }
    }
    if(pin.value.length !== 0 && pincon.value.length !== 0){
        if(pin.value.length >= 6 && pincon.value.length >= 6){
            if(pin.value !== pincon.value){
                buttomErr.style.color = "red";
                pin.style.color = "red";
                pincon.style.color = "red";
                buttomErr.textContent = "PIN does not match!";
            }
        }
    }
}

// ------- CHECK PASSWORD ------- // 
checkbox.addEventListener("click", () => {
    pin.type = pin.type === "password" ? "text" : "password";
    pincon.type = pincon.type === "password" ? "text" : "password";
})

// ------- SKIP-CONFIRM ------- //
const skip = document.getElementById("skipbtn");
const confirM = document.getElementById("confirmbtn");

skip.addEventListener("click", () => {
    let users = JSON.parse(localStorage.getItem("user")) || [];
    pin.required = false;
    pincon.required = false;

    if(!Phone && !Fullname){return;}

    users.push({
        phone: Phone,
        name: Fullname,
        userpin: null
    })
    localStorage.setItem("user", JSON.stringify(users));

    localStorage.setItem("currentUser", JSON.stringify({
        phone: Phone,
        name: Fullname,
        userpin: null
    }));

    buttomErr.style.color = "green";
    buttomErr.textContent = "Login successful!";
    setTimeout(() => {
        window.location.href = "homepage.html";
    
        phone.value = "";
        otp.value = "";
        firstname.value = "";
        lastname.value = "";
        pin.value = "";
        pincon.value = "";
        buttomErr.textContent = "";
    }, 1500);
})

confirM.addEventListener("click", () => {
    let users = JSON.parse(localStorage.getItem("user")) || [];
    pin.required = true;
    pincon.required = true;

    if(!match)return;
    buttomErr.textContent = "";

    users.push({
        phone: Phone,
        name: Fullname,
        userpin: pin.value
    })
    localStorage.setItem("user", JSON.stringify(users));

    localStorage.setItem("currentUser", JSON.stringify({
        phone: Phone,
        name: Fullname,
        userpin: pin.value
    }));
    setTimeout(() => {
        buttomErr.style.color = "green";
        buttomErr.textContent = "Registration successful!";
        setTimeout(() => {
            window.location.href = "homepage.html";
            buttomErr.textContent = "";
        }, 1500);
    }, 1000); 
    phone.value = "";
    otp.value = "";
    firstname.value = "";
    lastname.value = "";
    pin.value = "";
    pincon.value = "";

});

//----------------------------------------------------------------------------------//
// ------- BIRTHDAY ------- //
dateD.addEventListener("click", dateFocus);
dateY.addEventListener("click", dateFocus);
dateM.addEventListener("click", dateFocus);

function dateFocus(){
    dateY.placeholder = "YYYY";
    dateM.placeholder = "MM";
    dateD.placeholder = "DD";  
}


// ------- YEAR ------- //
dateY.addEventListener("input", () => {
    let y = dateY.value.replace(/\D/g, "");
    dateY.value = y;
    dateErr.style.color = "green";
    if (y.length === 1 && y.startsWith("0")) { dateY.value = "20";}
    if(y.length < 4){ dateErr.textContent = "";}
    if(y.length === 4){
        if(Number(y) < 1925){
            dateErr.textContent = "How were the dinosours, unc?";
            dateY.value = "1925";}
        else if(Number(y) > 2025){
            dateErr.textContent = "How was the race, bro? :P";
            dateY.value = "2025";}
        dateM.focus();
    }
    yearAccuracy();
})

// ------- MONTH ------- //
dateM.addEventListener("input", () => {
    let m = dateM.value.replace(/\D/g, "");
    dateM.value = m;
    if(m.length === 1 && !m.startsWith("0") && Number(m) != 1){ dateM.value = "0" + m; dateD.focus();}
    if(m.length === 2 && m === "00"){ dateM.value = "01";}
    if(m > 12){dateM.value = 12; dateD.focus;}
    dayAccuracy();
})

// ------- DAY -------- //
dateD.addEventListener("input", () => {
    let m = Number(dateM.value);
    let d = dateD.value.replace(/\D/g, "");
    dateD.value = d;
    if(d.length === 2 && d > 31){ dateD.value = 31}; 
    if(d.length === 2 && d === "00"){ dateD.value = "01"};
    if(d.length === 1 && d > 3){ dateD.value = "0" + d;}
    if(d.length === 1 && m === 2 && d.startsWith("3")){ dateD.value = "0" + d;}
    dayAccuracy();
})

function yearAccuracy(){
    let y = Number(dateY.value);
    let m = Number(dateM.value);
    let d = Number(dateD.value);
    let ds = dateY.value;
    if(m === 2 && ds.length === 4){
        if(d >= 29 && y % 4 == 0){ dateD.value = 29};
        if(d >= 28 && y % 4 != 0){ dateD.value = 28};
    }
}

function dayAccuracy() {
    let m = Number(dateM.value);
    let y = Number(dateY.value);
    let d = dateD.value;
    if(d.length === 2 ){
        if([1, 3, 5, 7, 8, 10, 12].includes(m) && d >= 31) dateD.value = 31;
        if([4, 6, 9, 11].includes(m) && d >= 30) dateD.value = 30;
        if([2].includes(m) && y % 4 === 0 && d >= 29) dateD.value = 29;
        if([2].includes(m) && y % 4 != 0 && d >= 28) dateD.value = 28;
    }
}

// Arrow key navigation
function addArrowSwitch(currentInput, prevInput, nextInput) {
    currentInput.addEventListener("keydown", (e) => {
        
        let pos = currentInput.selectionStart;
        let len = currentInput.value.length;

        // Left arrow → jump to previous input only if cursor at start
        if (e.key === "ArrowLeft" && pos === 0 && prevInput) {
            prevInput.focus();
            prevInput.setSelectionRange(prevInput.value.length, prevInput.value.length);
            e.preventDefault();
        }

        // Right arrow → jump to next input only if cursor at end
        if (e.key === "ArrowRight" && pos === len && nextInput) {
            nextInput.focus();
            nextInput.setSelectionRange(0, 0);
            e.preventDefault();
        }
    });
}

// Apply to birthday fields
addArrowSwitch(dateY, null, dateM);  // Year → Month
addArrowSwitch(dateM, dateY, dateD); // Month → Day
addArrowSwitch(dateD, dateM, null);  // Day ← Month
// ------------------------------------------------------------------------------//

// ------- GENDER ------- //

gender.addEventListener("click", () => {
    gender.readOnly = true;
    divGenderOptions.classList.replace("hide", "show");
})
gender.addEventListener("blur", () => {
    setTimeout(() => { 
        genderOptions.classList.add("hide"); 
    }, 150); // small delay to allow clicking options
});
male.addEventListener("click", () => {
    gender.readOnly = false;
    gender.value = "";
    gender.value = "male";
    gender.classList.add("filled");
    divGenderOptions.classList.replace("show", "hide");
})
female.addEventListener("click", () => {
    gender.readOnly = false;
    gender.value = "";
    gender.value = "female";
    gender.classList.add("filled");
    divGenderOptions.classList.replace("show", "hide");
})
others.addEventListener("click", () => {
    gender.readOnly = false;
    gender.value = "";
    gender.value = "others";
    gender.classList.add("filled");
    divGenderOptions.classList.replace("show", "hide");
})
