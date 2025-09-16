import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  studentId?: number;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) { 
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.studentId = +idParam;
        this.isEdit = true;
        this.studentService.getStudent(this.studentId).subscribe(student => {
          this.studentForm.patchValue({
            name: student.name,
            age: student.age,
            email: student.email
          });
        });
      }
    });
  }

  submit(): void {
    const student: Student = {
      id: this.studentId || 0,
      name: this.studentForm.value.name,
      age: this.studentForm.value.age,
      email: this.studentForm.value.email
    };

    if (this.isEdit && this.studentId) {
      student.id = this.studentId;
      this.studentService.updateStudent(student).subscribe(() => {
        this.router.navigate(['/students']);
      });
    } else {
      this.studentService.addStudent(student).subscribe(() => {
        this.router.navigate(['/students']);
      });
    }
  }
}
