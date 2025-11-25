let phoneList = [
  { name: "iPhone X", price: 400, qty: 3 },
  { name: "iPhone 11", price: 500, qty: 5 },
  { name: "iPhone 12", price: 600, qty: 7 },
];
let body = document.querySelector("tbody");

let showPhones = () => {
  body.innerHTML = "";
  phoneList.forEach((el, index) => {
    body.innerHTML += `
        <tr>
            <th scope="row">${index + 1}</th>
            <td>${el.name}</td>
            <td>${el.price} $</td>
            <td>${el.qty}</td>
            <td>${el.price * el.qty}</td>
            <td>
              <button class="btn btn-warning" onclick="editPhone(${index})">Edit</button>
              <button class="btn btn-danger" onclick="deletePhone(${index})">Delete</button>
            </td>
          </tr>
    `;
  });
};
showPhones();

let addNewPhone = () => {
  let phoneName = document.querySelector("#phoneName");
  let phonePrice = document.querySelector("#phonePrice");
  let phoneQty = document.querySelector("#phoneQty");
  if (phoneName.value && phonePrice.value && phoneQty.value) {
    phoneList.push({
      name: phoneName.value,
      price: phonePrice.value,
      qty: phoneQty.value,
    });
    phoneName.value = "";
    phonePrice.value = "";
    phoneQty.value = "";
    body.innerHTML = "";
    showPhones();
  }
};

let deletePhone = (index) => {
  let askTodelete = confirm(
    "Are you sure you want to remove this phone from the list"
  );
  if (askTodelete) {
    phoneList.splice(index, 1);
    console.log(phoneList);
    console.log(index);
    showPhones();
  }
};

let editPhone = (index) => {
  // let editName = confirm("Do you want to edit name ?");
  // let editPrice = confirm("Do you want to edit price ?");
  // let editQty = confirm("Do you want to edit qty ?");
  // if (editName) {
  //   phoneList[index].name = pr;
  // }
};
