import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';
@Component({selector:'app-header',standalone:true,templateUrl:'./header.component.html'})
export class HeaderComponent implements AfterViewInit {
  readonly links = [{id:'home',label:'Home'},{id:'about',label:'About'},{id:'expertise',label:'Expertise'},{id:'devops',label:'DevOps'},{id:'projects',label:'Projects'},{id:'experience',label:'Experience'},{id:'education',label:'Education'}];
  readonly active = signal('home'); readonly open = signal(false); readonly progress = signal(0);
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;
  ngAfterViewInit():void { requestAnimationFrame(()=>this.update()); }
  @HostListener('window:scroll') @HostListener('window:resize') update():void {
    const max = document.documentElement.scrollHeight-window.innerHeight;
    this.progress.set(max > 0 ? Math.min(100,Math.max(0,window.scrollY/max*100)) : 0);
    const sections=[...this.links.map(l=>l.id),'contact']; let current='home';
    for(const id of sections){const element=document.getElementById(id);if(element && element.getBoundingClientRect().top<=140)current=id;}
    if(max>0 && window.scrollY>=max-4)current='contact'; this.active.set(current);
    if(window.innerWidth>1100)this.open.set(false);
  }
  select(id:string):void {this.active.set(id);this.open.set(false);}
  @HostListener('document:keydown.escape') closeOnEscape():void {if(this.open()){this.open.set(false);this.menuButton?.nativeElement.focus();}}
}
