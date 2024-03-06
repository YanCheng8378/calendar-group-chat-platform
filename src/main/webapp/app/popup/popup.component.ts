import { Component } from '@angular/core';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss'],
})
export class PopupComponent {
  isVisible: boolean = false;
  GDPR: string = `
# Team 17 Data Protection Policy


## Introduction
This GDPR policy covers the calendar app developed by the UOB team project module Team 17. This policy is designed to ensure compliance with GDPR (general data protection regulation). It applies to all project members and other individuals with access to the data stored within our program.

We pledge to comply with GDPR and will provide full transparency and accountability in data processing activities.

## Data collection and use
We only collect and process data you put into the system. This includes:
 • User information such as username and password.
 • Your email, as part of the user profile.
 • Event information such as time, location, and the users associated.

Security informaiton such as passwords are hashed before storage.

For some functionalities of this program, locations are required to be stored.
Locations are stored as a name, map zoom, latitude, and longitude. Here are the scenarios where you can give us a location:
 • User's default location, set by users.
 • Event locations, set by users and suggested by the app.
We will never take your device's location.
The location data mentioned above is sent to OpenStreetMaps.

This program cannot and will not collect information regarding the special categories of personal data, as defined in GDPR these are .
 • Personal data concerning racial or ethnic origin.
 • Personal data revealing political opinions.
 • Personal data revealing religious or philosophical beliefs.
 • Personal data revealing trade union membership.
 • genetic and biometric data.
 • data concerning health.
 • data concerning sexual orientation.
This program also will not collect any financial information.

## Chat GDPR
In compliance with GDPR, our application takes the following measures with regards to chat messages:
 • Data Minimization: We ensure that only the necessary data for each chat message is collected, such as the message content, timestamp, and identifiers for the sender and chat room. No additional personal information is processed.
 • Purpose Limitation: Chat messages are solely used for the purpose of facilitating communication between users within the application. Messages are not used for any other purposes, such as advertising or profiling.
 • Data Retention: Chat messages are retained only for as long as necessary to provide the messaging service. Messages are automatically deleted from our systems after a period of 30 days, unless required for legal reasons.
 • Data Security: We employ industry-standard encryption to protect chat messages while in transit and at rest. Access to message data is strictly controlled and monitored.
 • User Rights: Users have the right to access their own chat messages, request corrections, or deletion according to GDPR 'Right to be Forgotten' regulations. Users can exercise these rights through their account settings or by contacting our data protection officer.
 • Data Transfers: All chat messages are stored and processed within the EU. If any data transfer outside the EU is required, it will be performed in compliance with GDPR transfer mechanisms, ensuring an adequate level of data protection.

 Please note that while we strive to protect the privacy and integrity of chat messages, users are advised to avoid sharing sensitive personal information within chat sessions.
##

## Calendar GDPR(MVP)
Within this Calendar feature, we are dedicated to safeguarding your privacy and personal data. Adhering to the requirements of the General Data Protection Regulation (GDPR), this statement is designed to inform you about our handling of your personal data.

Data Collection and Use
When utilizing our calendar feature, we may collect the following types of personal data:
 • Itinerary Information: This includes, but is not limited to, the locations, dates, and times of meetings and events.
 • Time Information: The specific start and end times of activities.
This information is gathered to enhance and provide our services, ensuring that you can efficiently manage and participate in your scheduled activities.

Data Sharing and Disclosure
Unless required by law, we will not share your itinerary and time information with any third parties. Should data sharing become necessary to offer our services or comply with legal obligations, we will ensure that the data recipients adhere to appropriate privacy protection standards.

User Rights:
Under GDPR, you are entitled to the following rights:
 • The Right to Access: You have the right to access personal data we hold about you.
 • The Right to Rectification: If the data we hold is inaccurate or incomplete, you have the right to request its correction.
 • The Right to Erasure: In certain circumstances, you have the right to request the deletion of your personal data.
 • The Right to Restrict Processing: You may have the right to request that we limit the processing of your personal data in certain situations.
 • The Right to Data Portability: You are entitled to receive a copy of the personal data you have provided to us and have the right to transmit that data to another organization.
##

## Data Collection Methods and Purposes

 • At Registration:
We collect user names, passwords, and email addresses at the time of user registration. These pieces of information are used to register a user within our system, enabling them to access and utilize our services fully.

 • During Chat Sessions:
We collect chat messages when users engage in chat conversations. This data is collected to record users' chat histories, allowing users to review these messages over a certain period. The collection of chat messages aids in enhancing the user experience by providing a reference of their interactions.

 • When Managing Personal Calendars:
In the process of importing or editing personal calendars, we collect information related to users' events, including but not limited to the times and locations of meetings. This information is utilized to offer a distinctive feature: the ability to merge individual calendars within a group to display available times without revealing the private events of all users. This functionality aims to facilitate group coordination by highlighting mutual availability without compromising the privacy of individual schedules.

These data collection practices are essential for delivering our services and features effectively, ensuring that users can manage their schedules, communicate with others, and enjoy enhanced functionality tailored to group dynamics and personal privacy preferences.
##

## Data storage
The data we recieve from you will be stored at a destonation within the UK.
We will only retain your data until Saturday the 1st of June 2024.

## Contact information
For any questions, suggestions, or feedback regarding our privacy policy, or potential security issues, please contact a member of the team:
name (email)\t\t\t\tMain feature
Anna (axg444@student.bham.ac.uk)\tCalendar Events
Zhuolun (zxl169@student.bham.ac.uk)\tCalendar display and weather
Taian (txp214@student.bham.ac.uk)\tGroup functionality
Xin Lee (xzl209@student.bham.ac.uk)\tCalendar integration from other programs
Efa (ixr237@student.bham.ac.uk)\t\tLocation and map features
Abdalla (asa185@student.bham.ac.uk)\tEvent time suggestions
Haoyuan (hxw146@student.bham.ac.uk)\tChat feature

## Cookie policy
The program's website uses cookies, small files that are downloaded onto your computer to be stored locally. We use cookies for a variety of reasons, particularly user login information so you don't have to enter your login details every time you enter the site, as well as local calendar information if you're using the program's basic loginless features. We do not store third party cookies.

## Data breach notification
In the case of a data breach, we will notify affected users. Given the short life-span of the data in storage, we believe this is the only necessary step.
  `;

  DIPA: string = `
Team 17 DPIA Form


Step 1: Identify the need for a DPIA


Explain broadly what project aims to achieve and what type of processing it involves. You may find it helpful to refer or link to other documents, such as a project proposal.
Summarise why you identified the need for a DPIA.

Our project aims to create a calendar app with the primary feature of creating group calendars, allowing for groups of individuals to find time slots where each of them are free to partake in an event. It involves processing event-based database queries, as well as queries involving other calendar app APIs, and Open Street Maps API.

A DPIA is required for this project for the following reasons.
Event location and location suggestion can be considered tracking people's locations
We could be processing data given to us by children


Step 2: Describe the processing


Describe the nature of the processing: how will you collect, use, store and delete data? What is the source of the data? Will you be sharing data with anyone? You might find it useful to refer to a flow diagram or other way of describing data flows. What types of processing identified as likely high risk are involved?

We collect data with user input. We store database in a database and with cookies. Features of our program offer complete deletion options for any input data, we have database managers capable of directly interacting with the database, and the data is scheduled for deletion on the 1st of june, 2024, giving the data a maximum storage time of 3 months, relative to the time of writing on 1st of march, 2024.

Location data will be stored in the system as three values: name, latitude, and longitude. This data will be sent to OpenStreetMaps.
There are no high-risk processes.

Describe the scope of the processing: what is the nature of the data, and does it include special category or criminal offence data? How much data will you be collecting and using? How often? How long will you keep it? How many individuals are affected? What geographical area does it cover?

The data collected does not include special category or criminal offence data. We will be collecting data as often as user inputs it, which is subject to usage. The location data covers the globe, but is likely to be exclusively used in the UK, and reference UK areas.

We process data to provide a fully functional calendar app with chat and location-based features. These features describe the context of the processing: what is the nature of your relationship with the individuals? How much control will they have? Would they expect you to use their data in this way? Do they include children or other vulnerable groups? Are there prior concerns over this type of processing or security flaws? Is it novel in any way? What is the current state of technology in this area? Are there any current issues of public concern that you should factor in? Are you signed up to any approved code of conduct or certification scheme (once any have been approved)?

Individuals with stored data within the system will be able to change and delete the data through trivial means.

Describe the purposes of the processing: what do you want to achieve? What is the intended effect on individuals? What are the benefits of the processing – for  you, and more broadly?

The benefits of data processing is the deployment and function of a calendar web app for the benefit of the user.


Step 3: Consultation process


Consider how to consult with relevant stakeholders: describe when and how you will seek individuals’ views – or justify why it’s not appropriate to do so. Who else do you need to involve within your organisation? Do you need to ask your processors to assist? Do you plan to consult information security experts, or any other experts?


During the development of the program, we seek views of trusted third parties for feedback on our program. Third parties are not exposed to private data of users. As part of development, individuals on the Computer Science team at University of Birmingham will view our project.


Step 4: Assess necessity and proportionality


Describe compliance and proportionality measures, in particular: what is your lawful basis for processing? Does the processing actually achieve your purpose? Is there another way to achieve the same outcome? How will you prevent function creep? How will you ensure data quality and data minimisation? What information will you give individuals? How will you help to support their rights? What measures do you take to ensure processors comply? How do you safeguard any international transfers?

The lawful basis for our processing is consent, users by signing up consent to have the data they provide us stored and processed. Our processing will achieve its process. We have developed our processing methods individually and believe they are the best or most efficient ways to provide the outcomes we are producing. We have a strict set of features to develop and develop will end after these features are developed. We have fully normalised databases with no useless information. The database contains no hidden information that doesn't show up in events, user profiles, or other front-end displays. Our GDPR and cookie policy is clearly outlined in its document. We outline what third parties who share data with and why in our GDPR.


Step 5: Identify and assess risks


Describe source of risk and nature of potential impact on individuals. Include associated compliance and corporate risks as necessary.  \tLikelihood of harm\tSeverity of harm\tOverall risk
There is a minimal risk of a security breach in data. If a data breach occurs, emails might be taken for the use of unsolicited marketing communications or other scam.\tpossible\tminimal\tlow
We store event locations if they are provided. In the case of a data breach, unauthorised accessors could infer user movements, habits, and home location. \tpossible\tSignificant\tmedium

Step 6: Identify measures to reduce risk


Identify additional measures you could take to reduce or eliminate risks identified as medium or high risk in step 5
Risk\tOptions to reduce or eliminate risk \tEffect on risk\tResidual risk\tMeasure approved
Event location data breach\t Discourage users from entering exact locations and ask for general locations.
Enforce general locations by processing user input to ensure locations are not specific.
reduced\tmedium\tYes


Step 7: Sign off and record outcomes


Item\tName/date\tNotes
Measures approved by:\tIfan (Efa) Rhys, 05/03/2024\tIntegrate actions back into project plan, with date and responsibility for completion
Residual risks approved by:\tIfan (Efa) Rhys, 05/03/2024\tIf accepting any residual high risk, consult the ICO before going ahead
DPO advice provided:\t App’s data processing should be compliant with GDPR.\tDPO should advise on
compliance, step 6 measures and whether processing can proceed
Summary of DPO advice: Ensure consent is provided during account creation. Implement the removal of specific locations and where possible abstract the ties between locations and events / users.\t
DPO advice accepted or overruled by:\tAccepted\tIf overruled, you must explain your reasons
Comments: None\t
Consultation responses reviewed by:\tn/a\tIf your decision departs from individuals’ views, you must explain your reasons
Comments: n/a\t
This DPIA will kept under review by:\tIfan (Efa) Rhys\tThe DPO should also review ongoing compliance with DPIA
  `;

  str: string = ``;

  showGDPR(): void {
    this.str = this.GDPR;
    this.isVisible = true;
  }

  showDIPA(): void {
    this.str = this.DIPA;
    this.isVisible = true;
  }

  hidePopup(): void {
    this.isVisible = false;
  }
}
