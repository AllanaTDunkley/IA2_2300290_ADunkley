/*
    Student:Allana Dunkley
    ID:2300290
    Individual Assignment #2 
*/
/*Sign and register form validation */

const formLogin = document.getElementById('login');
const formRegister = document.getElementById('register');
const form = formLogin || formRegister;
const name_input = document.getElementById('name-input')
const email_input = document.getElementById('email-input')
const dob_input = document.getElementById('dob-input')
const gender_input = document.getElementById('gender-input')
const password_input = document.getElementById('password-input')
const confirmpassword_input = document.getElementById('confirmpassword-input')
const error_message = document.getElementById('error-message')


if (form){
    form.addEventListener('submit',(e)=>{
        //e.preventDefault() Prevent Submission of form with errors//
        let errors =[]
        if(name_input){
            errors=getRegisterFormErrors(name_input.value, email_input.value,dob_input.value,gender_input.value,password_input.value,confirmpassword_input.value)
        }
        else{
            errors= getLoginFormErrors(email_input.value, password_input.value)
        }
        if(errors.length > 0){
            //if any error is in the array//
            e.preventDefault()
            error_message.innerText = errors.join(". ")
        }
    })
    function getRegisterFormErrors(name , email, dob, gender, password, confirmpassword){
        let errors=[]
        if (name ==''|| name==null){
            errors.push("full name is required")
            name_input.parentElement.classList.add('incorrect')
        }
        if (email ==''|| email==null){
            errors.push("email is required")
            email_input.parentElement.classList.add('incorrect')
        }
        if (dob ==''|| dob==null){
            errors.push("dateofbirth is required")
            dob_input.parentElement.classList.add('incorrect')
        }
        if (gender ==''|| gender==null){
            errors.push("gender is required")
            gender_input.parentElement.classList.add('incorrect')
        }
        if (password ==''|| password==null){
            errors.push("password is required")
            password_input.parentElement.classList.add('incorrect')               
        }
        if (confirmpassword ==''|| confirmpassword==null){
            errors.push("confirmpassword is required")
            confirmpassword_input.parentElement.classList.add('incorrect')
        }
        return errors;

    }

    function getLoginFormErrors(email, password){
    let errors = []

    if(email === '' || email == null){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }
    if(password === '' || password == null){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }
    if(password.length < 8){
        errors.push('Password must have at least 8 characters')
        password_input.parentElement.classList.add('incorrect')
    }
    return errors;
    }
    const allInputs = [name_input, email_input,dob_input,gender_input, password_input, confirmpassword_input].filter(input => input != null)

    allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if(input.parentElement.classList.contains('incorrect')){
        input.parentElement.classList.remove('incorrect')
        error_message.innerText = ''
        }
    })
    })
}
/*ADD TO CART BUTTON */
/*define the funcion addToCart*/
function addToCart(name, price, image, element) {
    /*read the cart from local storage and convert it to JSON text to javascript array*/
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    /*look into the array and find the product with the same name*/
    let item = cart.find(i => i.name === name);

    /*if statement checks if the item already exists; if it does, increase quantity by 1, otherwise add it with quantity 1*/
    if (item) {
        item.quantity += 1;
    } else {
        item = {
            name: name,
            image: image,
            price: price,
            quantity: 1
        };
        cart.push(item);
    }

    /*save updated cart to local storage*/
    localStorage.setItem("cart", JSON.stringify(cart));

    /*Update quantity div in product card*/
    if (element) {
        const qtyDiv = element.parentElement.querySelector(".cartAmount");
        if (qtyDiv) qtyDiv.textContent = item.quantity; 
    }
}

/*DELETE FROM CART BUTTON*/
/*define the funcion deleteFromCart*/
function deleteFromCart(name, element) {
    /*read the cart from local storage and convert it to JSON text to javascript array*/
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    /*filter out the item that matches the name, effectively removing it*/
    cart = cart.filter(item => item.name !== name);

    /*save the updated information to local storage*/
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update the quantity that user will see in the product box
    if (element) {
        const qtyDiv = element.parentElement.querySelector(".cartAmount");
        if (qtyDiv) qtyDiv.textContent = 0; 
    }

    alert(name + " removed from cart!");
}
