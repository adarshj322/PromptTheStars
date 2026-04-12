import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  sender: 'user' | 'rishi';
  text: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewChecked {
  title = 'RishiAI';
  
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

  messages: ChatMessage[] = [
    { sender: 'rishi', text: 'Namaste! I am RishiAI, your Vedic Astrologer. Please share your Date and Time of birth along with your location, and ask me any question about your destiny.' }
  ];
  
  userInput: string = '';
  isLoading: boolean = false;

  constructor(private http: HttpClient) {}

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

  sendMessage() {
    if (!this.userInput.trim() || this.isLoading) return;

    const userText = this.userInput;
    this.messages.push({ sender: 'user', text: userText });
    this.userInput = '';
    this.isLoading = true;

    // Call the Spring Boot backend chat endpoint directly
    this.http.post<any>('http://localhost:8080/api/chat/message', { message: userText })
      .subscribe({
        next: (res) => {
          this.isLoading = false;
          if (res.error) {
            this.messages.push({ sender: 'rishi', text: 'Error: ' + res.error });
          } else {
            this.messages.push({ sender: 'rishi', text: res.response });
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.messages.push({ sender: 'rishi', text: 'Sorry, my server connection failed. Is the Spring Boot backend running on port 8080?' });
          console.error('Chat API Error:', err);
        }
      });
  }
}
