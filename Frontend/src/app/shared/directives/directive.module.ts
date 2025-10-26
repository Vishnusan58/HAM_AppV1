import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnlyNumbersDirective } from './only-numbers.directive';
import { ShowForRoleDirective } from './role-visibility.directive';

@NgModule({
  imports: [CommonModule, OnlyNumbersDirective, ShowForRoleDirective],
  exports: [OnlyNumbersDirective, ShowForRoleDirective]
})
export class DirectiveModule {}
