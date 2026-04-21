import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import 'deep-chat';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    HttpClientModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'RishiAI';
  
  journalEntry: string = '';

  constructor(private http: HttpClient) {}

  // DeepChat styling configurations injected directly to its Shadow DOM API
  chatStyle = { 
    width: '100%', 
    height: '100%', 
    border: 'none', 
    backgroundColor: 'transparent' 
  };
  
  messageStyles = {
    default: {
      user: { bubble: { backgroundColor: 'rgba(216, 185, 255, 0.1)', color: '#d8b9ff', border: '1px solid rgba(216, 185, 255, 0.2)' } },
      ai: { bubble: { backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#e2e0fb', border: '1px solid rgba(255, 255, 255, 0.08)' } }
    }
  };

  textInput = {
    styles: {
      container: { backgroundColor: '#111125', border: '1px solid rgba(75, 68, 79, 0.15)', borderRadius: '12px' },
      text: { color: '#e2e0fb', padding: '10px' }
    },
    placeholder: { text: 'Ask RishiAI a question...', style: { color: '#bfc6dd' } }
  };

  initialMessages = [
    { role: 'ai', text: 'Namaste! I am RishiAI, your Vedic Astrologer. Share your birth details and log your daily thoughts to begin.' }
  ];

  /* Format outgoing DeepChat request for Spring Boot Controller */
  requestInterceptor = (details: any) => {
    // DeepChat natively wraps text in a messages array. Extract it.
    const userText = details.body.messages[0].text;
    return {
      headers: { 'Content-Type': 'application/json' },
      body: { message: userText }
    };
  };

  /* Format incoming Spring Boot response for DeepChat */
  responseInterceptor = (response: any) => {
    if (response.error) {
      return { text: "Error: " + response.error };
    }
    return { text: response.response };
  };

  saveJournalEntry() {
    if (!this.journalEntry.trim()) return;

    this.http.post('http://localhost:8080/api/journal', {
      content: this.journalEntry
    }).subscribe({
      next: (res: any) => {
        alert('Entry ingested into Vector memory!');
        this.journalEntry = '';
      },
      error: (err) => {
        console.error('Error saving entry:', err);
        alert('Failed to save to RAG Memory.');
      }
    });
  }
}
