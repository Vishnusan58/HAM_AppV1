import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appShowForRole]',
  standalone: true
})
export class ShowForRoleDirective {
  private currentRole: string | null = null;

  constructor(private tpl: TemplateRef<any>, private vcr: ViewContainerRef) {
    this.currentRole = localStorage.getItem('role');
  }

  @Input() set appShowForRole(allowedRoles: string | string[]) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    this.vcr.clear();
    if (this.currentRole && roles.includes(this.currentRole)) {
      this.vcr.createEmbeddedView(this.tpl);
    }
  }
}
