
var productList = [];
var siteName = document.getElementById('siteName');
var siteUrl = document.getElementById('siteUrl');
var userData = document.getElementById('userData');


function addProduct() {
    var name = siteName.value.trim();
    var url = siteUrl.value.trim();

    if (name === "" || url === "") {
        alert("Please fill both fields!");
        return;
    }
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }

    productList.push({ name: name, url: url });

    clearForm();
    displayProduct();
}

// clear function:
function clearForm() {
    siteName.value = "";
    siteUrl.value = "";
}

function displayProduct() {
    var box = "";

    if (productList.length === 0) {
        box = "<p class='text-center mt-4'></p>";
    } else {
        for (var i = 0; i < productList.length; i++) {
            var product = productList[i];
              var safeUrl = product.url.replace(/'/g, "\\'");
            box += `
                <div class="d-flex justify-content-around align-items-center mb-3">
                    <div class="table-index ps-5 mt-2">${product.name}</div>
                    <div class="table-name mt-2" style="padding-left: 40px;">${product.url}</div>
                    <button class="button1 mt-3" style="margin-left: 30px;" onclick="visitSite('${safeUrl}')">
                        <i class="fa-solid fa-eye"></i> Visit
                    </button>
                    <button onclick="deleteProduct(${i})" class="button2 mt-3">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </div>
            `;
        }
    }

    userData.innerHTML = box;
}

// visit function:
function visitSite(url) {
    if (!url) return;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    window.open(url, '_blank');
}

// delete function:
function deleteProduct(deleteIndex) {
    productList.splice(deleteIndex, 1);
    displayProduct();
}