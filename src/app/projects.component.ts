import { Component, ElementRef, ViewChild, signal, computed, OnDestroy } from '@angular/core';
import { PROJECTS, Project } from './projects.data';
@Component({selector:'app-projects',standalone:true,templateUrl:'./projects.component.html'})
export class ProjectsComponent implements OnDestroy {
  readonly filters=[{id:'all',label:'All work'},{id:'ai',label:'Applied AI'},{id:'fintech',label:'FinTech'},{id:'web',label:'Web'},{id:'mobile',label:'Mobile'},{id:'devops',label:'DevOps'}];
  readonly filter=signal('all'); readonly visible=computed(()=>PROJECTS.filter(p=>this.filter()==='all'||p.categories.includes(this.filter())));
  readonly preview=signal<Project|null>(null); readonly imageState=signal<'loading'|'ready'|'error'>('loading');
  @ViewChild('viewer',{static:true}) private viewer!: ElementRef<HTMLDialogElement>;
  private previousFocus:HTMLElement|null=null;
  openPreview(project:Project,trigger:HTMLElement):void {this.previousFocus=trigger;this.imageState.set('loading');this.preview.set(project);this.viewer.nativeElement.showModal();document.body.classList.add('viewer-open');}
  closePreview():void {this.viewer.nativeElement.close();}
  onClosed():void {document.body.classList.remove('viewer-open');this.preview.set(null);this.previousFocus?.focus();this.previousFocus=null;}
  backdrop(event:MouseEvent):void {if(event.target===this.viewer.nativeElement){const r=this.viewer.nativeElement.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)this.closePreview();}}
  ngOnDestroy():void {document.body.classList.remove('viewer-open');}
}
