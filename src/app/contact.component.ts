import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({selector:'app-contact',standalone:true,imports:[ReactiveFormsModule],templateUrl:'./contact.component.html'})
export class ContactComponent implements OnInit {
  readonly email='mohamedsihan1995@gmail.com';
  readonly topics=['Project inquiry','Job opportunity','Collaboration','General inquiry'];
  readonly form=inject(FormBuilder).nonNullable.group({name:['',[Validators.required,Validators.maxLength(100),Validators.pattern(/\S/)]],email:['',[Validators.required,Validators.email,Validators.maxLength(254)]],topic:['Project inquiry',Validators.required],message:['',[Validators.required,Validators.maxLength(3000),Validators.pattern(/\S/)]],website:['']});
  readonly direct=signal(false); readonly busy=signal(false); readonly submitted=signal(false); readonly status=signal(''); readonly error=signal(false); readonly copied=signal(false);
  async ngOnInit():Promise<void> {try{const r=await fetch('/api/contact',{headers:{Accept:'application/json'},cache:'no-store'}); if(r.ok && r.headers.get('content-type')?.includes('application/json')){const data=await r.json();this.direct.set(data.available===true);}}catch{/* email composition remains available */}}
  invalid(field:'name'|'email'|'topic'|'message'):boolean {const control=this.form.controls[field];return control.invalid&&(control.touched||this.submitted());}
  async submit():Promise<void> {
    this.submitted.set(true);this.form.markAllAsTouched();this.status.set('');this.error.set(false);
    if(this.form.invalid||this.busy())return;
    if(!this.direct()){this.compose();return;}
    this.busy.set(true);
    try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(this.form.getRawValue()),signal:AbortSignal.timeout(15000)});const result=await response.json();if(!response.ok||result.sent!==true)throw new Error('Delivery failed');this.status.set('Your message has been sent. Thank you for reaching out!');this.form.reset();this.submitted.set(false);}
    catch{this.error.set(true);this.status.set('Direct delivery is unavailable. Your message is still here — use Open email app to send it.');}
    finally{this.busy.set(false);}
  }
  compose():void {this.submitted.set(true);this.form.markAllAsTouched();if(this.form.invalid)return;const {name,email,topic,message}=this.form.getRawValue();const subject=`Portfolio inquiry: ${topic}`;const body=`Hello Sihan,\n\n${message.trim()}\n\nName: ${name.trim()}\nEmail: ${email.trim()}`;this.error.set(false);this.status.set('Email draft prepared. Send it from your email app to complete your message.');window.location.href=`mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;}
  async copyEmail():Promise<void>{try{await navigator.clipboard.writeText(this.email);this.copied.set(true);}catch{this.error.set(false);this.status.set('You can select and copy the email address shown on the left.');}}
}
