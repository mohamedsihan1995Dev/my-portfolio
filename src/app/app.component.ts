import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy } from '@angular/core';
import { HeaderComponent } from './header.component';
import { ProjectsComponent } from './projects.component';
import { ContactComponent } from './contact.component';
import { PortfolioMotion } from './portfolio-motion';
@Component({ selector:'app-root', standalone:true, imports:[HeaderComponent, ProjectsComponent, ContactComponent], templateUrl:'./app.component.html' })
export class AppComponent implements AfterViewInit, OnDestroy {
  private motion?: PortfolioMotion;
  constructor(private readonly host: ElementRef<HTMLElement>, private readonly zone: NgZone) {}
  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.motion = new PortfolioMotion(this.host.nativeElement);
      this.motion.start();
      if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    });
  }
  ngOnDestroy(): void { this.motion?.destroy(); }
}
