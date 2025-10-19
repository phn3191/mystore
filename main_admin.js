const courseList = document.getElementById('course-list');
const openAddCourseModal = document.getElementById('open-add-course-modal');
const courseModal = document.getElementById('course-modal');
const courseForm = document.getElementById('course-form');
const courseNameInput = document.getElementById('course-name');
const courseDescriptionInput = document.getElementById('course-description');

class Course{
    // Khởi tạo
    constructor(id,name,price,image,hot,description){
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
        this.hot = hot;
        this.description = description;
    }
    // render giao diện
    render(){
        return `
        <tr>
            <td>${this.id}</td>
            <td>${this.name}</td>
            <td>${this.price}</td>
            <td><img src="${this.image}"></img></td>
            <td>${this.hot}</td>
            <td>${this.description}</td>
            <td>
                <button class="action-button edit-button" data-id="${this.id}">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="action-button delete-button" data-id="${this.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        </tr>
        `
    }
}
// show dữ liệu khóa học
if(courseList){
    fetch(`http://localhost:3000/products/`)
        .then(response=>response.json())
        .then(courses=>{
            let html="";
            // console.log(course);
            courses.forEach(item=>{
                const course = new Course(
                  item.id,
                  item.name,
                  item.price,
                  item.image,
                  item.category,
                  item.hot,
                  item.description
                );
                html+=course.render();
            })
            courseList.innerHTML=html;
        })
        .catch(err => console.error("Lỗi tải sản phẩm:", err));
}

function fetchProducts() {
  fetch(`http://localhost:3000/products`)
    .then(response => response.json())
    .then(courses => {
      let html = "";
      courses.forEach(item => {
        const course = new Course(
          item.id,
          item.name,
          item.price,
          item.image,
          item.category,
          item.hot,
          item.description
        );
        html += course.render();
      });
      courseList.innerHTML = html;
    })
    .catch(err => console.error("Lỗi tải sản phẩm:", err));
}


// Hiện Modal thêm khóa học lên
if(openAddCourseModal){
    openAddCourseModal.addEventListener('click',()=>{
        courseModal.style.display='block';
    })
    courseForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // Lấy giá trị từ input ảnh (người dùng nhập link, ví dụ: img/phone.jpg hoặc https://...)
  const imageLink = document.getElementById('course-image')?.value || '';

  const newCourse = {
    id: Date.now().toString(),
    name: courseNameInput.value,
    price: 100000,
    image: imageLink, // ✅ dùng link nhập từ input
    category: "điện thoại",
    hot: false,
    description: courseDescriptionInput.value
  };

  fetch(`http://localhost:3000/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newCourse)
  })
    .then(res => res.json())
    .then(data => {
      alert("✅ Thêm sản phẩm thành công!");
      courseModal.style.display = 'none';
      courseNameInput.value = "";
      courseDescriptionInput.value = "";
      document.getElementById('course-image').value = "";
      fetchProducts(); // hoặc loadProducts()
    })
    .catch(error => console.error("Lỗi: ", error));
});

}