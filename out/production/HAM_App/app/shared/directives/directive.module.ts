import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlyNumbersDirective } from './only-numbers.directive';
import { ShowForRoleDirective } from './role-visibility.directive';

@NgModule({
  declarations: [OnlyNumbersDirective, ShowForRoleDirective],
  imports: [CommonModule],
  exports: [OnlyNumbersDirective, ShowForRoleDirective]
})
export class DirectiveModule {}
