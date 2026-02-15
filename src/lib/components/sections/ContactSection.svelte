<!-- #region script -->
<script lang="ts">
	import { HeadlineSection, Button } from "$components"

  let contactName = $state('asdf')
  let contactMail = $state('asdf@asdf.com')
  let informationAboutProject = $state('asdf')

  let isFormInvalid = $state(false)
  let isEmailSent = $state(false)
  let showErrorMessage = $state(false)
  let isLoading = $state(false)
  
  $inspect(isEmailSent)


// #region _onSubmut
  async function onSubmit(event: Event) {
    event.preventDefault()
    
    if(contactName && contactMail && informationAboutProject) {
      
// #region __form filled
      isLoading = true

      const response = await fetch("/api/send-mail", {
        method: "POST",
        body: JSON.stringify({ 
          contactName, 
          contactMail, 
          informationAboutProject 
        }), // body: JSON.stringify({ 
        headers: {
          'Content-Type': 'application/json'
        }
      }) // await fetch("/api/send-mail", {

      isLoading = false

      if (response.ok) {
        isEmailSent = true
      } else {
        showErrorMessage = true
      }
// #endregion __form filled

    } else {
      isFormInvalid = true
    } // } else {
    // if(contactName && contactMail && informationAboutProject) {
  } // async function onSubmit(event: Event) {
// #endregion _onSubmut


// #region _effect
  $effect(() => {
    if(contactName || contactMail || informationAboutProject) {
      isFormInvalid = false
    } // if(contactName || contactMail || informationAboutProject) {
  }) // $effect(() => {
// #endregion _effect

</script>
<!-- #endregion script-->




<!-- #region markup -->
<section class="mt-l">
  <HeadlineSection sectionName="contact-form">
    Let's Talk
  </HeadlineSection>
  
  <div class="form-container default-margin mt-m">
    {#if isEmailSent}

<!-- #region _mailSent true -->
      <div class="spinner-container">
        <h3>
          Thank you for getting in contact with me.
          I'll usually repply within 48 hours.
        </h3>
      </div>
<!-- #endregion _mailSent true -->

    {:else if isLoading}

<!-- #region _is loading -->
      <div class="spinner-containder">
        <div class="spinner"></div>
        <h3>Sending off the contact form</h3>
      </div>
<!-- #endregion _is loading -->

    {:else if showErrorMessage}

<!-- #region _ErrMsg true -->
      <h3>
        We seem to have trouble with our server at the moment.
        Please send me and email directly to
        <a class="link" href="mailto:asdf@asdf.com">
          asdf@asdf.com
        </a>
      </h3>
<!-- #endregion _ErrMsg true -->

    {:else}

<!-- #region _mailSent ! -->
      <form>
        <input
          type="text" 
          placeholder="Your Name"
          bind:value={contactName}
          class="text-input mb-m"
          class:input-error={
            isFormInvalid && 
            !Boolean(contactName.length)
          }
        />
        <input 
          type="email" 
          placeholder="Your Email"
          bind:value={contactMail}
          class="text-input mb-m"
          class:input-error={
            isFormInvalid && 
            !Boolean(contactMail.length)
          }
        />
        <textarea 
          class="text-input mb-m"
          class:input-error={
            isFormInvalid && 
            !Boolean(informationAboutProject.length)
          }
          placeholder="Tell me what's up"
          bind:value={informationAboutProject}
        ></textarea>
        <Button onclick={onSubmit} >
          Submit
        </Button>
      </form>
<!-- #endregion _mailSent ! -->

    {/if}
    
<!-- #region _text -->
    <div class="form-text">
      <h3 class="bold mb-s">
        Talk to me about your project
      </h3>
      <p>
        I'm always excited to hear about new and innovative ideas! Whether you're in the early stages of planning or have a well-defined project, I'm here to help bring your vision to life. Feel free to drop me a message with some details about your project, and let's start a conversation about how we can work together. I look forward to connecting with you and discussing the possibilities. Talk to you soon!
      </p>
    </div> <!-- class="form-text"> -->
<!-- #endregion _text -->

  </div> <!-- class="form-container default-margin-mt-m"> -->
  <div class="spinner"></div>
</section>
<!-- #endregion markup -->




<!-- #region styles -->
<style>
  section {
    padding-bottom: 140px;
  }

  .form-container {
    display: flex;
    justify-content: space-between;
  }

  .form-text {
    width: 40%;
  }
  
  form {
    width: 45%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  
  form * {
    font-size: 20px;
    font-family: "Inter Tight", sans-serif;
    font-weight: 500;
    color: black;
  }
  
  textarea,
  input {
    width: 100%;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 8px;
    padding: 4px 12px;
    outline: none;
    border: none;
    height: 40px;
  }
  
  textarea {
    height: 120px;
    margin-bottom: 40px;
  }
  
  textarea::placeholder,
  input::placeholder {
    font-size: 20px;
    font-weight: 400;
  }
  
  .input-error {
    background-color: rgba(223, 87, 87, 0.5);
  }

  .input-error::placeholder {
    color: white;
  }
  
  .spinner-container {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }

  .spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-left-color: black;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    display: inline-block;
    margin-right: 8px;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
</style>
<!-- #endregion styles -->