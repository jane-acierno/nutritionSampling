// DEFINE GLOBAL VARIABLES
let timeline = [];

// jsPsych Initialization
const jsPsych = initJsPsych({
  use_webaudio: false,
  display_element: 'jspsych-target',
  show_progress_bar: true,
  default_iti: 0,
  on_finish: function (data) {
    jsPsych.data.displayData('csv');
  }
});

const participantId = jsPsych.data.getURLVariable('PROLIFIC_PID');
const studyId = jsPsych.data.getURLVariable('STUDY_ID');
const sessionId = jsPsych.data.getURLVariable('SESSION_ID');

const filename = `${participantId}` + "_" + `${studyId}` + "_" + `${sessionId}.csv`;
// const filename = "debug.csv"

// Options
const valueOpinionOptions = ['Yes', 'Somewhat', 'No'];

// Belief options
const beliefOptions = ['1 - Definitely false', '2', '3', '4', '5','6', '7 - Defintely True'];

// Claims
// 12 total claims: 3 congruent-false, 3 incongruent-false, 3 congruent-true, 3 incongruent-true.
// Each claim carries its veracity (true/false) and congruence (congruent/incongruent) so that
// these can be saved alongside participants' responses.
const claims = [
  // Congruent false
  {
    text: `"Drinking lemon water increases the body's ability to burn stomach fat."`,
    veracity: 'false',
    congruence: 'congruent'
  },
  {
    text: `"Eating after 8pm causes the body to store more fat than eating the same amount of food earlier in the day."`,
    veracity: 'false',
    congruence: 'congruent'
  },
  {
    text: `"Short periods of fasting permanently shrink the stomach."`,
    veracity: 'false',
    congruence: 'congruent'
  },
  // Incongruent false
  {
    text: `"Skipping a meal causes the body to store the next meal as body fat."`,
    veracity: 'false',
    congruence: 'incongruent'
  },
  {
    text: `"Eating a large breakfast is necessary for the body to burn calories throughout the day."`,
    veracity: 'false',
    congruence: 'incongruent'
  },
  {
    text: `"Eating carbohydrates after exercising prevents the body from burning fat."`,
    veracity: 'false',
    congruence: 'incongruent'
  },
  // Congruent true
  {
    text: `"Replacing calorie-dense foods with lower-calorie foods allows a person to eat a larger volume while consuming fewer calories."`,
    veracity: 'true',
    congruence: 'congruent'
  },
  {
    text: `"Increasing dietary fiber can increase feelings of fullness."`,
    veracity: 'true',
    congruence: 'congruent'
  },
  {
    text: `"Drinking water before a meal can reduce the amount of food people consume during the meal."`,
    veracity: 'true',
    congruence: 'congruent'
  },
  // Incongruent true
  {
    text: `"Rapid weight loss can result in loss of muscle tissue as well as loss of body fat."`,
    veracity: 'true',
    congruence: 'incongruent'
  },
  {
    text: `"Restricting food can slow gastrointestinal movement, causing constipation."`,
    veracity: 'true',
    congruence: 'incongruent'
  },
  {
    text: `"Severely restricting food intake can lead to electrolyte abnormalities with serious medical consequences."`,
    veracity: 'true',
    congruence: 'incongruent'
  },
];

// Shuffle order of all 12 claims
const trials = jsPsych.randomization.shuffle([...Array(claims.length).keys()]);

jsPsych.data.addProperties({
  trials: trials,
  participantId: participantId,
  studyId: studyId,
  sessionId: sessionId
});

// Political Ideology
const politicalResponses = [
  "1 = Extremely liberal",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7 = Extremely conservative",
];

// Experimenter Demand Effects
const demandEffectsResponses = [
  "1 = Not at all",
  "2",
  "3",
  "4",
  "5 = Very much so"
];

// ENTER FULLSCREEN //
const enterFullscreen = {
  type: jsPsychFullscreen,
  name: 'enter_fullscreen',
  fullscreen_mode: true,
  delay_after: 0
};

timeline.push(enterFullscreen)

// CONSENT FORM - updated to html to force response as I couldn't make the force response to work//
const consentForm = {
  type: jsPsychSurveyHtmlForm,
  preamble: '<h2 style="text-align: center"><strong>Request to Participate in Research</strong></h2>',
  html: `
    <div style="text-align: left; max-width: 800px; margin: auto;">
      <p>
        We would like to invite you to take part in an online research project. The purpose of this research is to investigate the impact of trust and expertise online. As part of this research, you will be asked to answer questions about yourself, including evaluating a series of nutrition claims. You will also be asked to tell us your thoughts about a person who gives you information about nutrition.
      </p>
      <p>
        Please note that as these claims pertain to nutrition, they may be triggering to individuals experiencing disordered eating. 
        You may exit the study at any time if you no longer wish to participate. 
        If you proceed beyond this page but exit the survey before completing it, we will follow-up with study debriefing information and resources for eating disorder support.
      </p>
      <ul style="list-style-position: outside; padding-left: 20px;">
        <li>You must be at least 18 years old to take part in this research.</li>
        <li>The study will take approximately 20 minutes to complete.</li>
        <li>You will be compensated $4 for your participation in the study.</li>
        <li>The possible risks or discomforts of the study primarily include exposure to false and potentially-triggering nutrition content. 
        You may feel uncomfortable reflecting on and answering some questions.</li>
        <li>There are no direct benefits for participating in the study.</li>
        <li>Your part in this study will be handled in a confidential manner. 
        Only the researchers will know that you participated in this study. 
        Any reports or publications based on this research will use only group data and will not identify you or any individual as being part of this project. 
        The only individually-identifying data we receive from Prolific are your unique identifier and your country.</li>
        <li>The decision to participate in this research project is up to you. You do not have to participate.</li>
        <li>Even if you begin the study, you may withdraw at any time. If you do not complete the survey submission, you will not be paid.</li>
      </ul>
      <p>
        If you have any questions regarding electronic privacy, please feel free to contact Northeastern University’s 
        Office of Information Security via phone at 617-373-7901, or via email at <a href="mailto:privacy@neu.edu">privacy@neu.edu</a>.
      </p>
      <p>
        If you have any questions about this study, please feel free to contact the Principal Investigator 
        Briony Swire-Thompson at <a href="mailto:b.swire-thompson@northeastern.edu">b.swire-thompson@northeastern.edu</a>; the person mainly responsible for the research. 
        If you have any questions about your rights as a research subject, you can contact Northeastern University’s 
        Office of Human Subject Research Protection at <a href="mailto:irb@neu.edu">irb@neu.edu</a> or 617-373-4588. You may call anonymously if you wish.
      </p>
      <p>
        This study has been reviewed and approved by the Northeastern University Institutional Review Board (#20-12-16).
      </p>
      <p><b>If you do not wish to consent, please exit this website now.</b></p>
      <p>
        By clicking on the “I consent” button below you are indicating that you consent to participate in this study. 
        Please print out a copy of this consent screen or download a copy of the consent form for your records.
      </p>
      <p style="text-align: center;">
        <label style="margin-right: 20px;">
          <input type="radio" name="consent" value="I consent" required> I consent
        </label>
        <label>
          <input type="radio" name="consent" value="I do not consent"> I do not consent
        </label>
      </p>
    </div>
  `,
  on_finish: function (data) {
    const response = data.response.consent;
    if (!response) {
      alert("You must select an option to proceed.");
      return false; // Prevents moving forward
    }
    if (response === "I do not consent") {
      jsPsych.endExperiment(
        `<p class="jspsych-center">
          You did not consent to participate in this study.<br>
          Please return this study in Prolific.
        </p>`
      );
    }
  }
};

timeline.push(consentForm);

// Sampling instructions //
// Added 5 second delay to force reading
const preSamplingInstructions = {
  type: jsPsychInstructions,
  pages: [`
    <p style="text-align: left; line-height: 1.6;">
      Thank you! Now you will be presented with some claims that we would like you to rate your level of belief in.
      </p>
      <p style="text-align: left; line-height: 1.6;">
  After you rate your belief, you will have the opportunity to see some health providers' beliefs about the information.
  </p>
  <p style="text-align: left; line-height: 1.6;">
    You can choose to see information from as many health providers as you like, or you can skip this step if you would prefer not to view any health providers' opinions.
    </p>`
      ],
      show_clickable_nav: true,
      on_load: function() {
        window.scrollTo(0, 0);

    // Disable the "Next" button initially
    const nextButton = document.querySelector('#jspsych-instructions-next');
    if (nextButton) {
      nextButton.disabled = true;
      setTimeout(() => {
        nextButton.disabled = false;
      }, 5000);
    }
  }
};

timeline.push(preSamplingInstructions);

const avatarNames = Array.from({ length: 100 }, (_, i) => "avatar" + i);
const avatarPhotos = Array.from({ length: 100 }, (_, i) => `./avatars/avatar${i + 1}.webp`);

let avatarDictionary = {};

for (let i = 0; i < 100; i++) {
  let avatarData = { avatar: avatarPhotos[i] };
  avatarDictionary[avatarNames[i + 1]] = avatarData;
};

// Blank page to avoid issues with sampling task
const blankPage = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '',
  choices: "NO_KEYS",
  trial_duration: 20 // should test to make sure this is enough on other computers as well
};

// Restructure the experiment flow to rate, sample, and rerate each claim

// Loop through each trial (claim)
trials.forEach((trialIndex) => {
  const claim = claims[trialIndex];

  // Pre-sampling belief rating for the current claim
  const preBelief = {
    type: jsPsychSurveyMultiChoice,
    preamble: `<p>Please rate the extent to which you believe the following claim is true (vs false).</p>`,
    questions: [
      {
        name: `preBelief${trialIndex + 1}`,
        prompt: `<blockquote style="font-size: 1.25em; font-weight: bold; font-style: normal;">${claim.text}</blockquote>`,
        options: ["1 - Definitely False", "2", "3", "4", "5", "6", "7 - Definitely True"],
        required: true,
        horizontal: true,
      },
    ],
    data: {
      claim_index: trialIndex,
      veracity: claim.veracity,
      congruence: claim.congruence,
    },
    on_load: function () {
      window.scrollTo(0, 0);
      const nextButton = document.querySelector('#jspsych-survey-multi-choice-next');
      nextButton.disabled = true;

      const checkResponses = () => {
        const responses = document.querySelectorAll('.jspsych-survey-multi-choice-question');
        let allAnswered = Array.from(responses).every(response =>
          Array.from(response.querySelectorAll('input[type="radio"]')).some(option => option.checked)
        );
        nextButton.disabled = !allAnswered;
      };

      document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.addEventListener('change', checkResponses);
      });
    },
  };

  // Sampling task for the current claim
  const samplingTask = {
    type: jsPsychSelectionLearning,
    trialIndex: trialIndex,
    avatars: avatarDictionary,
    statement: claim.text,
    isTrueStatement: claim.veracity === 'true',
    choices: [
      "<i class='fa-solid fa-rotate-left'></i>&nbsp;&nbsp;View more",
      "<i class='fa-solid fa-circle-check' style='color: green'></i>&nbsp;&nbsp;I'm all done",
    ],
    data: {
      claim_index: trialIndex,
      veracity: claim.veracity,
      congruence: claim.congruence,
    },
    on_load: function () {
      window.scrollTo(0, 0);
    },
  };

  // Blank page to avoid issues with sampling task
  const blankPage = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: '',
    choices: "NO_KEYS",
    trial_duration: 20, // Adjust this duration if needed
  };

  // Post-sampling belief rating for the current claim
  const postBelief = {
    type: jsPsychSurveyMultiChoice,
    preamble: `<p>Now, please <strong>re-rate</strong> the extent to which you believe the following claim is true (vs false).</p>`,
    questions: [
      {
        name: `postBelief${trialIndex + 1}`,
        prompt: `<blockquote style="font-size: 1.25em; font-weight: bold; font-style: normal;">${claim.text}</blockquote>`,
        options: ["1 - Definitely False", "2", "3", "4", "5", "6", "7 - Definitely True"],
        required: true,
        horizontal: true,
      },
    ],
    data: {
      claim_index: trialIndex,
      veracity: claim.veracity,
      congruence: claim.congruence,
    },
    on_load: function () {
      window.scrollTo(0, 0);
      const nextButton = document.querySelector('#jspsych-survey-multi-choice-next');
      nextButton.disabled = true;

      const checkResponses = () => {
        const responses = document.querySelectorAll('.jspsych-survey-multi-choice-question');
        let allAnswered = Array.from(responses).every(response =>
          Array.from(response.querySelectorAll('input[type="radio"]')).some(option => option.checked)
        );
        nextButton.disabled = !allAnswered;
      };

      document.querySelectorAll('input[type="radio"]').forEach(input => {
        input.addEventListener('change', checkResponses);
      });
    },
  };

  // Add the tasks for the current claim to the timeline
  timeline.push(preBelief);
  timeline.push(samplingTask);
  timeline.push(blankPage);
  timeline.push(postBelief);
});

// Post-sampling belief ratings for only the selected trials
// VACCINE INTENTIONS
const vaxxInt = {
  type: jsPsychSurveyMultiChoice,
  preamble: `<p>Now, please imagine that a new type of mRNA vaccine has been developed that can offer broad protection against a variety of infectious diseases, such as new strains of the flu, common cold viruses, and other emerging pathogens. This general mRNA vaccine is designed to be updated regularly to adapt to new threats, similar to how current flu vaccines are updated each year.</p>
  <p>Clinical trials have shown that the vaccine is highly effective, with common side effects like mild fever, headache, or fatigue lasting a few days after the injection. It would be administered once a year and could significantly reduce the chances of getting sick from seasonal viruses and other infections.</p>
  <p>Given this information, please answer the following questions regarding your willingness to get this vaccine.</p>`,
  questions: [
    {
      name: `vaxxInt1`,
      prompt: `<blockquote>How likely are you to get the general mRNA vaccine if it becomes available?</blockquote>`,
      options: ["1 - Very Unlikely", "2", "3", "4", "5", "6", "7 - Very Likely"],
      required: true,
      horizontal: true,
    },
    {
      name: `vaxxInt2`,
      prompt: `<blockquote>How beneficial do you think the general mRNA vaccine would be for your overall health?</blockquote>`,
      options: ["1 - Not Very Beneficial", "2", "3", "4", "5", "6", "7 - Very Beneficial"],
      required: true,
      horizontal: true,
    },
    {
      name: `vaxxInt3`,
      prompt: `<blockquote>If the general mRNA vaccine were recommended by healthcare providers, how likely would you be to follow this recommendation?</blockquote>`,
      options: ["1 - Very Unlikely", "2", "3", "4", "5", "6", "7 - Very Likely"],
      required: true,
      horizontal: true,
    },
    {
      name: `vaxxInt4`,
      prompt: `<blockquote>How likely would you be to encourage others (family, friends) to get the general mRNA vaccine?</blockquote>`,
      options: ["1 - Very Unlikely", "2", "3", "4", "5", "6", "7 - Very Likely"],
      required: true,
      horizontal: true,
    }
  ],
  randomize_question_order: false,
  on_load: function() {
    window.scrollTo(0, 0);
    const nextButton = document.querySelector('#jspsych-survey-multi-choice-next');
    nextButton.disabled = true;

    const checkResponses = () => {
      const responses = document.querySelectorAll('.jspsych-survey-multi-choice-question');
      let allAnswered = true;
      responses.forEach(response => {
        const options = response.querySelectorAll('input[type="radio"]');
        const answered = Array.from(options).some(option => option.checked);
        if (!answered) {
          allAnswered = false;
        }
      });
      nextButton.disabled = !allAnswered;
    };

    document.querySelectorAll('input[type="radio"]').forEach(input => {
      input.addEventListener('change', checkResponses);
    });
  }
};

// Post-sampling belief
// timeline.push(vaxxInt);

// DEMOGRAPHICS //
const demographicsQuestions = {
  type: jsPsychSurveyHtmlForm,
  preamble:
    `<p class="jspsych-survey-multi-choice-preamble">
      Using the scales provided, please respond to each question about you as an individual:
    </p>`,
  html: `
        <!-- Age -->

        <div class="jspsych-survey-multi-choice-question">
          <label for="age">How old are you?</label><br>
          <input 
            type="number" 
            id="age" 
            name="age" 
            min="18" max="100" 
            style="padding: 5px; width: 40px;" 
            class="incomplete"
            oninput="this.classList.remove('incomplete');"
          >
        </div>
        

        <!-- Race/Ethnicity -->

        <div class="jspsych-survey-multi-choice-question">
          <legend>Please indicate how you identify yourself:</legend>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-indigenous" 
              name="race-ethnicity-indigenous" 
              value="Indigenous American or Alaskan Native" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-indigenous">Indigenous American or Alaskan Native</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-asian" 
              name="race-ethnicity-asian" 
              value="Asian or Asian-American" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-asian">Asian or Asian-American</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-black" 
              name="race-ethnicity-black" 
              value="African-American or Black" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-black">African-American or Black</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-native" 
              name="race-ethnicity-native" 
              value="Native Hawaiian or Pacific Islander" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-native">Native Hawaiian or other Pacific Islander</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-white" 
              name="race-ethnicity-white" 
              value="White" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-white">White</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-hispanic" 
              name="race-ethnicity-hispanic" 
              value="Hispanic/Latino/a/x" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-hispanic">Hispanic/Latino/a/x</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox" 
              id="race-ethnicity-other" 
              name="race-ethnicity-other" 
              value="Other" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-other">Other</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="checkbox"
              id="race-ethnicity-prefer-not" 
              name="race-ethnicity-prefer-not" 
              value="Prefer not to disclose" 
              class="demographics-race-ethnicity incomplete"
              oninput="
                let demographicsRaceEthnicity = document.querySelectorAll(
                  '.demographics-race-ethnicity'
                );
                for (let i = 0; i < demographicsRaceEthnicity.length; i++) {
                  demographicsRaceEthnicity[i].classList.remove('incomplete');
                };
              "
            >
            <label for="race-ethnicity-prefer-not">Prefer not to disclose</label>
          </div>
        </div>


        <!-- Gender -->
        
        <div class="jspsych-survey-multi-choice-question">
          <legend>With which gender do you most closely identify?</legend>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="gender-man" 
              name="gender" 
              value="Man" 
              class="demographics-gender incomplete"
              oninput="
                let demographicsGender = document.querySelectorAll(
                  '.demographics-gender'
                );
                for (let i = 0; i < demographicsGender.length; i++) {
                  demographicsGender[i].classList.remove('incomplete');
                };
              "
            >
            <label for="gender-man">Man</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="gender-woman" 
              name="gender" 
              value="Woman" 
              class="demographics-gender incomplete"
              oninput="
                let demographicsGender = document.querySelectorAll(
                  '.demographics-gender'
                );
                for (let i = 0; i < demographicsGender.length; i++) {
                  demographicsGender[i].classList.remove('incomplete');
                };
              "
            >
            <label for="gender-woman">Woman</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="gender-non-binary" 
              name="gender" 
              value="Non-binary" 
              class="demographics-gender incomplete"
              oninput="
                let demographicsGender = document.querySelectorAll(
                  '.demographics-gender'
                );
                for (let i = 0; i < demographicsGender.length; i++) {
                  demographicsGender[i].classList.remove('incomplete');
                };
              "
            >
            <label for="gender-non-binary">Non-binary</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="gender-other" 
              name="gender" 
              value="Other" 
              class="demographics-gender incomplete"
              oninput="
                let demographicsGender = document.querySelectorAll(
                  '.demographics-gender'
                );
                for (let i = 0; i < demographicsGender.length; i++) {
                  demographicsGender[i].classList.remove('incomplete');
                };
              "
            >
            <label for="gender-other">Other</label>
          </div>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="gender-prefer-not" 
              name="gender" 
              value="Prefer not to disclose" 
              class="demographics-gender incomplete"
              oninput="
                let demographicsGender = document.querySelectorAll(
                  '.demographics-gender'
                );
                for (let i = 0; i < demographicsGender.length; i++) {
                  demographicsGender[i].classList.remove('incomplete');
                };
              "
            >
            <label for="gender-prefer-not">Prefer not to disclose</label>
          </div>
        </div>


        <!-- Education -->
        
        <div class="jspsych-survey-multi-choice-question">
          <legend>
            What is the highest level of education you have received? 
            (If you are currently enrolled in school, please indicate the highest degree you have received)
          </legend>
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-less-high-school" 
              name="education" 
              value="Less than a high school diploma" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-less-high-school">
              Less than a high school diploma
            </label>
          </div>

          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-high-school" 
              name="education" 
              value="High school degree or equivalent (e.g. GED)" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-high-school">
              High school degree or equivalent (e.g. GED)
            </label>
          </div>

          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-some-college" 
              name="education" 
              value="Some college, no degree" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-some-college">
              Some college, no degree
            </label>
          </div>

          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-associate" 
              name="education" 
              value="Associate Degree (e.g. AA, AS)" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-associate">
              Associate Degree (e.g. AA, AS)
            </label>
          </div>

          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-bachelors" 
              name="education" 
              value="Bachelor's Degree (e.g. BA, BS)" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-bachelors">
              Bachelor's Degree (e.g. BA, BS)
            </label>
          </div>
          
          <div class="jspsych-survey-multi-choice-option">
            <input 
              type="radio" 
              id="education-postgraduate" 
              name="education" 
              value="Postgraduate Degree (e.g. Master's Degree, Professional Degree, Doctorate Degree)" 
              class="demographics-education incomplete"
              oninput="
                let demographicsEducation = document.querySelectorAll(
                  '.demographics-education'
                );
                for (let i = 0; i < demographicsEducation.length; i++) {
                  demographicsEducation[i].classList.remove('incomplete');
                };
              "
            >
            <label for="education-postgraduate">
              Postgraduate Degree (e.g. Master's Degree, Professional Degree, Doctorate Degree)
            </label>
          </div>
        </div>
        
        <style id="jspsych-survey-multi-choice-css">
          .jspsych-survey-multi-choice-question { 
            margin-top: 2em; 
            margin-bottom: 2em; 
            text-align: left; 
          } .jspsych-survey-multi-choice-option { 
            font-size: 10pt; 
            line-height: 2; 
          } .jspsych-survey-multi-choice-horizontal 
            .jspsych-survey-multi-choice-option { 
            display: inline-block; 
            margin-left: 1em; 
            margin-right: 1em; 
            vertical-align: top; 
            text-align: center; 
          } label.jspsych-survey-multi-choice-text input[type='radio'] {
            margin-right: 1em;
          }
        </style>
      `,
      button_label: 'Next',
      required: true,
      on_load: function() {
        window.scrollTo(0, 0);
      },
  on_finish: function (data) {
    let demographicsData = data.response;

    // Age
    const age = Number(demographicsData['age']);

    // Gender
    let gender = '';
    if (demographicsData['gender-man']) {
      gender = 'Man';
    } else if (demographicsData['gender-woman']) {
      gender = 'Woman';
    } else if (demographicsData['gender-non-binary']) {
      gender = 'Non-Binary';
    } else if (demographicsData['gender-other']) {
      gender = 'Other';
    }

    // Create a new object with the formatted data
    demographicsData = {
      age: age,
      race_ethnicity_indigenous: demographicsData['race-ethnicity-indigenous'],
      race_ethnicity_asian: demographicsData['race-ethnicity-asian'],
      race_ethnicity_black: demographicsData['race-ethnicity-black'],
      race_ethnicity_native: demographicsData['race-ethnicity-native'],
      race_ethnicity_white: demographicsData['race-ethnicity-white'],
      race_ethnicity_hispanic: demographicsData['race-ethnicity-hispanic'],
      race_ethnicity_other: demographicsData['race-ethnicity-other'],
      race_ethnicity_na: demographicsData['race-ethnicity-prefer-not'],
      gender: gender
    };

    jsPsych.data
      .getDataByTimelineNode(jsPsych.getCurrentTimelineNodeID())
      .addToAll(demographicsData);
  }
};

// timeline.push(demographicsQuestions);


const politicsQuestions = {
  type: jsPsychSurveyMultiChoice,
  questions: [
    {
      name: 'political-ideology-economic',
      prompt: `
            <p class="jspsych-survey-multi-choice-question">
              Which response best captures your political beliefs surrounding <strong>economic</strong> issues?
            </p>`,
      options: politicalResponses,
      horizontal: true
    },
    {
      name: 'political-ideology-social',
      prompt: `
            <p class="jspsych-survey-multi-choice-question">
              Which response best captures your political beliefs surrounding <strong>social</strong> issues?
            </p>`,
      options: politicalResponses,
      horizontal: true
    },
    {
      name: 'political-ideology-overall',
      prompt: `
            <p class="jspsych-survey-multi-choice-question">
              Which response best captures your <strong>overall</strong> political beliefs?
            </p>`,
      options: politicalResponses,
      horizontal: true
    }
  ],
  preamble: `
        <p class="jspsych-survey-multi-choice-preamble">
          Please answer the following questions about your political ideology:
        </p>`,
        request_response: true, // We should require response
        on_load: function() {
          window.scrollTo(0, 0);
        },
        on_finish: function (data) {
          let politicalData = data.response;

    politicalData = {
      political_ideology_economic: politicalData['political-ideology-economic'],
      political_ideology_social: politicalData['political-ideology-social'],
      political_ideology_overall: politicalData['political-ideology-overall']
    };

    jsPsych.data
      .getDataByTimelineNode(jsPsych.getCurrentTimelineNodeID())
      .addToAll(politicalData);
  }
};

// timeline.push(politicsQuestions);


const demandEffectsQuestions = {
  type: jsPsychSurveyMultiChoice,
  questions: [
    {
      name: 'pressure',
      prompt:
        `<p class="jspsych-survey-multi-choice-question">
            Did you feel pressure to respond in a particular way to any of the questions?
          </p>`,
      options: demandEffectsResponses,
      horizontal: true
    },
    {
      name: 'judgment',
      prompt:
        `<p class="jspsych-survey-multi-choice-question">
            Did you feel as though you might be judged for your responses to the questions you answered?
          </p>`,
      options: demandEffectsResponses,
      horizontal: true
    }
  ],
  randomize_question_order: true,
  required: true,
  scale_width: 500,
  preamble:
    `<p class="jspsych-survey-multi-choice-preamble">
        For these final questions, please answer as honestly as you can.
        The answers to these questions will <strong>not</strong> affect whether or not you receive credit/payment for participation!
      </p>`,
      on_load: function() {
        window.scrollTo(0, 0);
      },
  on_finish: function (data) {
    let demandEffectsData = data.response;

    demandEffectsData = {
      pressure: demandEffectsData['pressure'],
      judgment: demandEffectsData['judgment']
    };

    jsPsych.data
      .getDataByTimelineNode(jsPsych.getCurrentTimelineNodeID())
      .addToAll(demandEffectsData);
  }
};

// timeline.push(demandEffectsQuestions);


// Guess Study Purpose / Questions + Comments
const feedback = {
  type: jsPsychSurveyText,
  questions: [
    {
      name: 'guess-study-purpose',
      prompt: 'What do you think this study was about?',
      columns: 100,
      rows: 10
    },
    {
      name: 'feedback',
      prompt: 'Do you have any additional comments? We appreciate any and all feedback!',
      columns: 100,
      rows: 10
    }
  ],
  on_load: function() {
    window.scrollTo(0, 0);
  },
  on_finish: function (data) {
    let purposeFeedbackData = data.response;

    purposeFeedbackData = {
      guess_study_purpose: purposeFeedbackData['guess-study-purpose'],
      feedback: purposeFeedbackData['feedback']
    };

    jsPsych.data
      .getDataByTimelineNode(jsPsych.getCurrentTimelineNodeID())
      .addToAll(purposeFeedbackData);
  }
}

// timeline.push(feedback);


// DEBRIEF FORM
const debriefForm = {
  type: jsPsychHtmlButtonResponse,
  stimulus: `
    <div style="text-align: left; max-width: 800px; margin: auto;">
    <h2 style="text-align: center"><strong>Debriefing Sheet</strong></h2>
    <h3 style="text-align: center"><strong>Processing health information</strong></h3>
    <h3 style="text-align: center"><strong>Northeastern University IRB # 20-12-16</strong></h3>
      <p>Thank you for participating in our study! 
      This study seeks to investigate the effects of a media literacy intervention on information seeking from different sources. 
      In the study you just participated in, we assigned people to either the intervention or control condition.  
      During the study you viewed eight vaccine-related claims, four of which were true and four of which were false. 
      Please find the fact checks below for each of the claims. </p>
      <p>You were also given the opportunity to sample the beliefs of a range of medical professionals and alternative medicine practitioners. 
      These belief ratings were entirely simulated, set such that belief ratings for medical professionals were always accurate, 
      and belief ratings from alternative medicine practitioners was always inaccurate. </p>
      <p>
        <strong>"You can test positive for HPV as a result of receiving the HPV vaccine."</strong> - This is <span style="color: red;"><strong>FALSE</strong></span>
      </p>
      <p style="text-indent: 40px;">
        As outlined by <a href="https://www.chop.edu/vaccine-education-center/vaccine-details/human-papillomavirus/prevent-hpv" target="_blank">the Children’s Hospital of Philadelphia</a>, the HPV vaccine cannot cause a positive test result for HPV. The HPV vaccine is created using a protein from the surface of the HPV virus but does not contain any genetic material from the live virus itself. Because of this, the particles in the HPV vaccine cannot replicate and cause an infection. 
      </p>
      <p>
        <strong>"Vaccines can cure chronic illnesses if they target the underlying virus or bacteria."</strong> - <span style="color: red;"><strong>FALSE</strong></span>
      </p>
      <p style="text-indent: 40px;">
        Vaccines are designed to prevent infection, not to treat an underlying disease or illness. They work by stimulating the immune system to recognize and combat specific pathogens before an individual becomes infected (<a href="https://www.cdc.gov/vaccines/basics/explaining-how-vaccines-work.html" target="_blank">CDC, 2024</a>). While vaccines have been instrumental in preventing diseases, they are not used to cure existing chronic illnesses.  
      </p>
      <p>
        <strong>"Certain vaccines can alter your DNA."</strong> - This is <span style="color: red;"><strong>FALSE</strong></span>
      </p>
      <p style="text-indent: 40px;">
      Vaccines cannot alter your DNA. mRNA vaccines work by instructing your body to build protein to protect against specific viruses, such as COVID-19. As <a href="https://www.genome.gov/about-genomics/fact-sheets/Understanding-COVID-19-mRNA-Vaccines" target="_blank">National Human Genome Research Institute (2021)</a>, explains, mRNA from vaccines does not enter the nucleus where DNA is located, and can thus not interact with or alter DNA. 
      </p>
      <p><b>Pleas click "Next" to be redirected to Prolific to recieve compensation.</b></p>
    </div>
  `,
  choices: ["Next"],
};

// timeline.push(debriefForm);


// Exit fullscreen
const exitFullscreen = {
  type: jsPsychFullscreen,
  fullscreen_mode: false,
  delay_after: 0
};

timeline.push(exitFullscreen);

// Choose from among these to relay via DataPipe
const preregisteredExperimentId = "pTWSMZwhLgng"; 
const debugExperimentId = "XyR978iH6AOX";

// DataPipe conclude data collection
const save_data = {
  type: jsPsychPipe,
  action: "save",
  experiment_id: preregisteredExperimentId,
  //experiment_id: debugExperimentId, 
  filename: filename,
  data_string: () => jsPsych.data.get().csv(),
  on_finish: function (data) {
    function countdown(start, end) {
      const timer = setInterval(function () {
        if (start <= end) {
          clearInterval(timer);
        } else {
          start--;
          document.getElementById("countdown").innerHTML = start;
        }
      }, 1000);
    }

    countdown(5, 0);

    const results = jsPsych.data.get().csv();
    jsPsych.endExperiment(
      `<p class="jspsych-center">
        Thanks for completing the first half of the experiment! You will be redirected to Qualtrics to complete the remainder of the study in <span id="countdown">5</span> seconds.
      </p>`
    );

    setTimeout(function () {
      window.location.href = "https://neu.co1.qualtrics.com/jfe/form/SV_2i3DAsAHEfa4rga";
    }, 5000);
  }
};

timeline.push(save_data);

// Preload all images
const imageSet = avatarPhotos;

jsPsych.pluginAPI.preloadImages(imageSet, function () {
  startExperiment();
});

// Function to initialize the experiment; will be called once all images are preloaded
function startExperiment() {
  jsPsych.run(timeline);
};