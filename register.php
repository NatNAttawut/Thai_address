<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register</title>
    <link rel="shortcut icon" href="http://netra.lpru.ac.th/~webmaster/raja.gif"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">
    <link rel="stylesheet" href="Register.css?v=1.1">
    <script src="https://code.jquery.com/jquery-3.3.1.slim.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.3.1/dist/js/bootstrap.bundle.min.js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.3.1/dist/css/bootstrap.min.css" integrity="sha384-ggOyR0iXCbMQv3Xipma34MD+dH/1fQ784/j6cY/iJTQUOhcWr7x9JvoRxT2MZw1T" crossorigin="anonymous">
</head>
<style>
    .required-field::after {
        content: " *";
        color: red;
    }
</style>
<body>

    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card">
                    <div class="card-header text-center">
                        <h3 class="header-title">Register</h3>
                    </div>
                    <div class="card-body">
                        <form action="register_submit.php" method="POST" enctype="multipart/form-data">
                            <div class="form-row">
                                <div class="form-group col-md-6">
                                    <label for="inputUsername" class="required-field">Username</label>
                                    <input type="text" class="form-control" id="inputUsername" name="username" placeholder="Username" required>
                                </div>
                                <div class="form-group col-md-6">
                                    <label for="inputPassword4" class="required-field">รหัสผ่าน</label>
                                    <input type="password" class="form-control" id="inputPassword4" name="password" placeholder="Password" required>
                                </div>
                                <div class="form-group col-md-12">
                                    <label for="inputEmail4" class="required-field">อีเมล</label>
                                    <input type="email" class="form-control" id="inputEmail4" name="email" placeholder="Email" required>
                                </div>
                                <div class="form-group col-md-6">
                                    <label for="inputName" class="required-field">ชื่อ</label>
                                    <input type="text" class="form-control" id="inputName" name="first_name" placeholder="Name" required>
                                </div>
                                <div class="form-group col-md-6">
                                    <label for="inputLastName" class="required-field">นามสกุล</label>
                                    <input type="text" class="form-control" id="inputLastName" name="last_name" placeholder="LastName" required>
                                </div>
                                <div class="form-group col-md-12">
                                    <label for="inputTel" class="required-field">เบอร์โทรศัพท์</label>
                                    <input type="text" class="form-control" id="inputTel" name="phone" placeholder="Phone Number" required>
                                </div>
                                <div class="form-group col-md-6">
                                    <label for="inputHouseNumber" class="required-field">บ้านเลขที่</label>
                                    <input type="text" class="form-control" id="inputHouseNumber" name="house_number" placeholder="House number" required>
                                </div>
                                <div class="form-group col-md-6">
                                    <label for="inputAlley">ซอย/ถนน</label>
                                    <input type="text" class="form-control" id="inputAlley" name="alley" placeholder="Alley / Road">
                                </div>
                                <div class="form-group col-md-6">
                                    <label class="required-field">จังหวัด</label>
                                    <select id="province" name="province_id" class="form-control" required></select>
                                    </div>

                                <div class="form-group col-md-6">
                                    <label class="required-field">อำเภอ</label>
                                    <select id="district" name="district_id" class="form-control" required disabled></select>
                                </div>

                                <div class="form-group col-md-6">
                                    <label class="required-field">ตำบล</label>
                                    <select id="subdistrict" name="subdistrict_id" class="form-control" required disabled></select>
                                </div>

                                <div class="form-group col-md-6">
                                    <label for="inputPostcode" class="required-field">รหัสไปรษณีย์</label>
                                    <input type="text" id="postcode" name="postcode" class="form-control" placeholder="รหัสไปรษณีย์" readonly>

                                </div>
                                <div class="form-group col-md-12">
                                    <label for="inputLandmark">จุดสังเกต</label>
                                    <input type="text" class="form-control" id="inputLandmark" name="landmark" placeholder="Landmark">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="profile_picture">แนบรูปโปรไฟล์</label>
                                <input type="file" id="profile_picture" name="profile_picture"  >
                            </div>

                            <div class="form-group">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="gridCheck" required>
                                    <label class="form-check-label required-field" for="gridCheck">
                                        ยินยอมให้ดำเนินการเก็บรวบรวมข้อมูลดังกล่าว
                                    </label>
                                </div>
                            </div>
            <div class="row justify-content-center mt-5">
                <div class="col-md-8">
                    <form action="submit.php" method="POST">
                        <div class="form-group">
            
  
                        </div>
                        <div class="form-group text-center">
                            <button type="submit" class="btn btn-primary btn-lg">Submit</button>
                            <button type="reset" class="btn btn-warning btn-lg">Reset</button>
                        </div>

                            
                        </form>
                    </div>
                </div>
            </div>
        </div>

        
                </form>
            </div>
        </div>
    </div>

    <script src="register.js"></script>
</body>
</html>
