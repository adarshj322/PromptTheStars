import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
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
    MatButtonModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'RishiAI';
  
  journalEntry: string = '';

  initialMessages = [
    { role: 'ai', text: 'Namaste! I am RishiAI, your Vedic Astrologer. Share your birth details and log your daily thoughts to begin.' }
  ];

  /* Format outgoing DeepChat request for Spring Boot Controller */
  requestInterceptor = (details: any) => {
    // DeepChat natively wraps text in a messages array. Extract it.
    const userText = details.body.messages[0].text;
    return {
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
    console.log('Sending to RAG Memory:', this.journalEntry);
    alert('Journal Entry marked for ingestion into pgvector RAG memory!');
    this.journalEntry = '';
  }
}
