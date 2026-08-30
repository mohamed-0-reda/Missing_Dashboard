const btnEmployee = document.getElementById('btn-employee');
const btnAdmin = document.getElementById('btn-admin');
const viewEmployee = document.getElementById('employee-view');
const viewAdmin = document.getElementById('admin-view');

function switchView(view) {
    if(view === 'employee') {
        viewEmployee.classList.add('active');
        viewAdmin.classList.remove('active');
        btnEmployee.classList.add('active');
        btnAdmin.classList.remove('active');
    } else {
        viewAdmin.classList.add('active');
        viewEmployee.classList.remove('active');
        btnAdmin.classList.add('active');
        btnEmployee.classList.remove('active');
    }
}

if (btnEmployee && btnAdmin) {
    btnEmployee.addEventListener('click', () => switchView('employee'));
    btnAdmin.addEventListener('click', () => switchView('admin'));
}

const addItemForm = document.getElementById('add-item-form');
const submitBtn = document.querySelector('.premium-btn');

// رابط جوجل شيتس الخاص بك يعمل هنا
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwh2bZq_M10EBWOo3ie7IQprSsx1fy5ceHsl6tZxfWGeg-UFg0CQfvRY7FV9-ENtWFs/exec';

if (addItemForm) {
    addItemForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>جاري الإرسال...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>';
        submitBtn.disabled = true;

        const name = document.getElementById('itemName').value;
        const category = document.getElementById('itemCategory').value;
        
        // جلب القيمة من أزرار الـ Radio الجديدة
        const priorityElement = document.querySelector('input[name="priority"]:checked');
        const priority = priorityElement ? priorityElement.value : 'عادي';

        const formData = new FormData();
        formData.append('name', name);
        formData.append('category', category);
        formData.append('priority', priority);

        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors'
        }).then(() => {
            addItemForm.reset();
            // إعادة تحديد الأهمية العادية كافتراضي بعد الإرسال
            document.querySelector('input[value="عادي"]').checked = true;
            
            alert('✅ تم تسجيل المنتج بنجاح!');
            submitBtn.innerHTML = originalBtnHTML;
            submitBtn.disabled = false;
        }).catch((error) => {
            alert('❌ حدث خطأ في الاتصال، تأكد من جودة الإنترنت وحاول مرة أخرى.');
            submitBtn.innerHTML = originalBtnHTML;
            submitBtn.disabled = false;
        });
    });
}