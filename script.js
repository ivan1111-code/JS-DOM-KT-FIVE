class Card {
  constructor() {
    this.form = document.forms.form_card;
    this.card = document.querySelector('.card');
    this.table = document.querySelector('#table');
    
    this.input1();
    this.input2();
    this.input3();
    this.input4();
    this.input5();
    this.submit();
  }
  input1() {
    this.form.elements[0].addEventListener("change", (event) => {
      const banksPhoto = {
        'alpha-bank': 'https://static.tildacdn.com/tild3732-6565-4564-a535-306662363638/Group_473825531.png',
        'sberbank': 'https://avatars.mds.yandex.net/i?id=901a55b9502d98eb23c52380e38113a0_l-5584020-images-thumbs&n=13',
        't-bank': 'https://avatars.mds.yandex.net/i?id=a0107e5e1b151539f227b517a72cab7212d28a0e-5318461-images-thumbs&n=13',
        'raifaizen-bank': 'https://liquipedia.net/commons/images/f/fa/Raiffeisen_Bank_icon_allmode.png',
        'vtb': 'https://h.careers/_next/image?url=https%3A%2F%2Fproduction-cdn.whalesyncusercontent.com%2Fv2%2Fcd2c0eb24245955e24aab431%2F96364a7224899a1e4badb348%2F5f76941831037f2c0a50f681%2F-----------------------(17).png&w=1920&q=75',
        '': 'https://i.sstatic.net/qxzCM.jpg'
      }
      this.card.children[0].children[0].src = banksPhoto[event.target.value]
    });
  }
  input2() {
    this.form.elements[1].addEventListener('change', (event) => {
      const paymentPhoto = {
        'mastercard': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/960px-MasterCard_Logo.svg.png',
        'visa': 'https://growthzonecmsprodeastus.azureedge.net/sites/1737/2024/01/Visa_Brandmark_Blue_RGB_2021-7ec4f370-d79a-447e-978b-e4c2ee88c4d3.png',
        'unionpay': 'https://avatars.mds.yandex.net/i?id=39348c094d0933d7f083c3804647909d48f5d276-5277098-images-thumbs&n=13'
      }
      const paymentPhotoCSS = {
        'mastercard': '60px',
        'visa': '30px',
        'unionpay': '50px'
      }
      this.card.children[1].children[0].style.height = paymentPhotoCSS[event.target.value];
      this.card.children[1].children[0].src = paymentPhoto[event.target.value];
    });
  }
  input3() {
    this.form.elements[2].addEventListener("input", (event) => {
      event.target.value = event.target.value.replace(/[^0-9]/g, '');

      const word = event.target.value
      let c1 = 0;
      let c2 = 0;
      let i = 0;
      while (i < 4) {
        this.card.children[3].children[i].innerText = ''
        i++
      }
      
      for (let i of word) {
        if (c1 === 4) {
          c2++
          c1 = 0
        }
        c1++
        this.card.children[3].children[c2].innerText += i
      }
      
    });

    this.form.elements[2].addEventListener('keydown', (event) => {
      if (event.keyCode === 32) {
        event.preventDefault();
      }
    });
  }
  input4() {
    this.form.elements[3].addEventListener('input', (event) => {
      event.target.value = event.target.value.replace(/[^a-zA-Z ]/g, '');
      this.card.children[4].innerText = event.target.value
    });
    this.form.elements[3].addEventListener('blur', (event) => {
      const check = event.target.value.split('')
      if (check.includes(' ')) {
        let spaces = [];
        for (let i of check) {
          if (i === ' ') spaces.push(i)
        }
        if (spaces.length > 1) {
          alert('Недопустимое количество пробелов у имени держателя карты')
          event.target.value = '';
          this.card.children[4].innerText = '';
        }
      } else {
        alert('Ошибка! отсутсвует пробел в имени держателя карты')
        event.target.value = '';
        this.card.children[4].innerText = '';
      }
    })
  }
  input5() {
    this.form.elements[4].addEventListener('input', (event) => {
      this.card.children[5].innerText = '';
      event.target.value = event.target.value.replace(/[^0-9]/g, '')
      const word = event.target.value;
      let a = 0;
      for (let i of word) {
        if (a === 2) {
          this.card.children[5].innerText += '/';
        }
        a++
        this.card.children[5].innerText += i;
      }
      
    });
  }
  submit() {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true
      for (let i of this.form) {
        const name = i.getAttribute("name")
        switch (name) {
          case "number":
            if (i.value.length < 16) {
              valid = false
              alert("Номер карты должен быть не менее 16 символов")
              break
            }
          case "holder":
            if (i.value.length < 4) {
              valid = false
              alert("Имя держателя карты должно быть не менее 4 символов")
              break
            }
          case "year":
            if (i.value.length < 4) {
              valid = false
              alert("Дата окончания должна быть в формате MMYY")
              break
            }
          case "submit_button":
            break
        }
      }
      
      if (valid) {
        this.table.style.visibility = 'visible'
        let cur = 0;
        let table = this.table.querySelectorAll('td')
        for (let td of table) {
          table[cur].innerText = this.form.children[cur].value
          cur++
        }
      }
    })
  }
}

const card = new Card()
