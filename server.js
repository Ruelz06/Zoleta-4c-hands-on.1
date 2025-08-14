const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Attendance Form</title>
    <style>
        :root {
            --primary-color: #000000; /* Black */
            --secondary-color: #ff69b4; /* Pink */
            --accent-color: #ff1493; /* Hot pink */
            --text-color: #333;
            --border-radius: 8px;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f8f8f8; /* Light gray */
            color: #000000; /* Black text */
            padding: 20px;
        }
        
        .container {
            max-width: 800px;
            margin: 40px auto;
            background: #ffffff; /* White */
            border: 2px solid #000000; /* Black border */
            padding: 30px;
            border-radius: var(--border-radius);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        h1 {
            color: var(--primary-color); /* Black */
            margin-bottom: 30px;
            text-align: center;
            font-size: 28px;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: var(--primary-color);
        }
        
        input[type="text"], input[type="number"] {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #ddd;
            border-radius: var(--border-radius);
            font-size: 16px;
            transition: border-color 0.3s;
        }
        
        input:focus {
            outline: none;
            border-color: var(--primary-color);
        }
        
        .attendance-options {
            display: flex;
            gap: 20px;
            margin-top: 15px;
        }
        
        .attendance-option {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .attendance-option input[type="checkbox"] {
            width: 20px;
            height: 20px;
            accent-color: var(--primary-color);
        }
        
        .status-indicator {
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 14px;
            font-weight: 500;
        }
        
        .present {
            background-color: #ff69b4; /* Pink */
            color: #000000; /* Black text */
        }
        
        .late {
            background-color: #000000; /* Black */
            color: #ff69b4; /* Pink text */
        }
        
        .submit-btn {
            background-color: var(--primary-color);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: var(--border-radius);
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.3s;
            width: 100%;
            margin-top: 10px;
            font-weight: 600;
        }
        
        .submit-btn:hover {
            background-color: #000000; /* Black */
        }
        
        @media (max-width: 600px) {
            .attendance-options {
                flex-direction: column;
                gap: 10px;
            }
            
            .container {
                padding: 20px;
            }
            
            h1 {
                font-size: 24px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Student Attendance Record</h1>
        
        <form id="attendanceForm">
            <div class="form-group">
                <label for="lastName">Last Name</label>
                <input type="text" id="lastName" name="lastName" required placeholder="Enter last name">
            </div>
            
            <div class="form-group">
                <label for="firstName">First Name</label>
                <input type="text" id="firstName" name="firstName" required placeholder="Enter first name">
            </div>
            
            <div class="form-group">
                <label for="section">Section</label>
                <input type="text" id="section" name="section" required placeholder="Enter section">
            </div>
            
            <div class="form-group">
                <label>Attendance Status</label>
                <div class="attendance-options">
                    <div class="attendance-option">
                        <input type="checkbox" id="present" name="present" onchange="updateStatus(event)">
                        <label for="present" class="status-indicator present">Present</label>
                    </div>
                    
                    <div class="attendance-option">
                        <input type="checkbox" id="late" name="late" onchange="updateStatus(event)">
                        <label for="late" class="status-indicator late">Late</label>
                    </div>
                </div>
            </div>
            
            <button type="submit" class="submit-btn">Submit Attendance</button>
        </form>
    </div>

    <script>
        function updateStatus(event) {
            const presentCheckbox = document.getElementById('present');
            const lateCheckbox = document.getElementById('late');
            
            // Ensure only one checkbox can be selected at a time
            if (presentCheckbox.checked && lateCheckbox.checked) {
                if (event.target.id === 'present') {
                    lateCheckbox.checked = false;
                } else {
                    presentCheckbox.checked = false;
                }
            }
        }
        
        document.getElementById('attendanceForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const lastName = document.getElementById('lastName').value;
            const firstName = document.getElementById('firstName').value;
            const section = document.getElementById('section').value;
            const isPresent = document.getElementById('present').checked;
            const isLate = document.getElementById('late').checked;
            
            let status = 'Absent';
            if (isPresent) status = 'Present';
            if (isLate) status = 'Late';
            
            // Here you would typically send this data to a server
            alert("Attendance recorded:\nName: " + firstName + " " + lastName + "\nSection: " + section + "\nStatus: " + status);
            
            // Reset form
            this.reset();
        });
    </script>
</body>
</html>


        `);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });