import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnergyAgentComponent } from './energy.component';

describe('EnergyAgentComponent', () => {
  let component: EnergyAgentComponent;
  let fixture: ComponentFixture<EnergyAgentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnergyAgentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EnergyAgentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the agent title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Smart Grid Energy Management Agent');
  });
});
