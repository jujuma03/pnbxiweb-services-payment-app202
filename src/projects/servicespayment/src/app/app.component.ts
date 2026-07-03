import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  ngOnInit(): void {
    this._loadNewRelicScript();
  }

  _loadNewRelicScript(): void {
    if (environment.newrelic === 'prd') {
      let scriptSrc: string;
      scriptSrc = `/assets/js/newrelic-${environment.newrelic}.js`;

      const script = document.createElement('script');
      script.async = true;
      script.src = scriptSrc;
      document.head.appendChild(script);
    }
  }
}
