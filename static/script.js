document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.querySelector("form");

    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            const password = document.querySelector(
                "input[name='password']"
            );

            const confirmPassword = document.querySelector(
                "input[name='confirm_password']"
            );

            // This validation only applies to the Register page
            if (confirmPassword) {

                if (password.value !== confirmPassword.value) {

                    alert("Passwords do not match.");

                    event.preventDefault();

                    return;
                }

                if (password.value.length < 8) {

                    alert("Password must be at least 8 characters long.");

                    event.preventDefault();

                    return;
                }
            }

        });

    }

});
