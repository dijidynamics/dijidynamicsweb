import React from 'react'
import asp01 from '/asp/aspwebapi01.png'
import asp02 from '/asp/aspwebapi02.png'
import asp03 from '/asp/aspwebapi03.png'
import asp04 from '/asp/aspwebapi04.png'
import asp05 from '/asp/aspwebapi05.png'
import asp06 from '/asp/aspwebapi06.png'
import asp07 from '/asp/aspwebapi07.png'
import asp08 from '/asp/aspwebapi08.png'
import asp09 from '/asp/aspwebapi09.png'
import asp010 from '/asp/aspwebapi10.png'
import asp011 from '/asp/aspwebapi11.png'
import asp012 from '/asp/aspwebapi12.png'
import asp013 from '/asp/aspwebapi13.png'
import asp014 from '/asp/aspwebapi14.png'
import asp015 from '/asp/aspwebapi15.png'
import asp016 from '/asp/aspwebapi16.png'
import asp017 from '/asp/aspwebapi17.png'

function Aspnet() {
  return (
      <div className='bg-[#f2f6f8]'>
<div className="mx-auto w-[80%] max-w-7xl">
  <div className="bg-white rounded-xl border border-[#cae4f1] p-6 md:p-8 mt-6">

    {/* Tutorial Title */}
    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
      ASP.NET Core Web API + Azure SQL + Entity Framework Core + Azure App Service
    </h1>

    <p className="text-gray-600 text-base md:text-lg mb-8">
      Build and deploy a full-stack Web API using C#, ASP.NET Core,
      Entity Framework Core, Azure SQL and Azure App Service.
    </p>


    {/* ==================== STEP 1 ==================== */}

    <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-8 mb-5 pb-2 border-b">
      Step 1: Configure the ASP.NET Core Web API Project
    </h2>

    <p className="text-gray-700 mb-3">
      Open <strong>Visual Studio</strong> → Select{" "}
      <strong>Create a new project</strong>.
    </p>

    <img
      src={asp01}
      alt="Create a new ASP.NET Core Web API project"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

    <p className="text-gray-700 mb-3">
      Select <strong>ASP.NET Core Web API</strong> and then click{" "}
      <strong>Next</strong>.
    </p>

    <img
      src={asp02}
      alt="Select ASP.NET Core Web API template"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

    <p className="text-gray-700 mb-3">
      Enter the <strong>Project name</strong> and{" "}
      <strong>Solution name</strong>, then click <strong>Next</strong>.
    </p>

    <img
      src={asp03}
      alt="Configure project and solution name"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

    <p className="text-gray-700 mb-3">
      Select <strong>.NET 10.0 (Long Term Support)</strong> as the framework,
      then click <strong>Create</strong>.
    </p>

    <img
      src={asp04}
      alt="Select .NET 10 framework"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

    <p className="text-gray-700 mb-3">
      The Visual Studio Solution Explorer should look approximately like this:
    </p>

    <img
      src={asp05}
      alt="ASP.NET Core Web API project in Visual Studio"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-8"
    />


    {/* ==================== STEP 2 ==================== */}

    <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-10 mb-5 pb-2 border-b">
      Step 2: Create and Configure an Azure SQL Database
    </h2>


    {/* Step 2.1 */}
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-3">
      Step 2.1: Open Azure Portal
    </h3>

    <p className="text-gray-700 mb-4">
      Open the <strong>Microsoft Azure Portal</strong>.
    </p>

    <img
      src={asp06}
      alt="Open Azure Portal and SQL databases"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />


    {/* Step 2.2 */}
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-3">
      Step 2.2: Create an Azure SQL Database
    </h3>

    <p className="text-gray-700 mb-4">
      Click <strong>Create</strong> → Select{" "}
      <strong>SQL database (Free offer)</strong>.
    </p>

    <img
      src={asp07}
      alt="Create Azure SQL Database"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />
<p className="text-gray-700 mb-3">
  Select your <strong>Subscription</strong> and create a dedicated{" "}
  <strong>Resource Group</strong> for the tutorial.
</p>
<p className="text-gray-700 mb-3">
  Click <strong>Create new</strong> to create an Azure SQL logical server.
</p>
    <img
      src={asp08}
      alt="Configure Azure SQL Database"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />
<p className="text-gray-700 mb-3">
  Enter the server name, select the available region, and configure
  SQL Server authentication. Then click <strong>OK</strong>.
</p>

    <img
      src={asp09}
      alt="Configure Azure SQL Database settings"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

<p className="text-gray-700 mb-3">
  Verify the database name, resource group, and SQL Server details.
  Then click <strong>Review + create</strong>.
</p>
    <img
      src={asp010}
      alt="Create Azure SQL Server"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />
<p className="text-gray-700 mb-3">
  The SQL Server deployment has been accepted by Azure. Wait until the
  deployment status changes to <strong>Completed</strong> or{" "}
  <strong>Succeeded</strong>.
</p>
    <img
      src={asp011}
      alt="Azure SQL Database configuration"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />
<p className="text-gray-700 mb-3">
  Open <strong>Resource Manager</strong> → Select <strong>All resources</strong>
  → Locate and select <strong>EmployeeTutorialDB</strong>.
</p>
    <img
      src={asp012}
      alt="Azure SQL Database deployment"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />
<p className="text-gray-700 mb-3">
  Azure will start deploying the SQL Server and database.
  Wait until the deployment is completed successfully.
</p>
    <img
      src={asp013}
      alt="Azure SQL Database resource"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-8"
    />


    {/* Step 2.3 */}
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-3">
      Step 2.3: Configure Azure SQL Firewall
    </h3>

    <p className="text-gray-700 mb-4">
      Configure the Azure SQL Server firewall to allow your development
      computer to connect to the database.
    </p>

    <img
      src={asp014}
      alt="Configure Azure SQL Firewall"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-8"
    />


    {/* Step 2.4 */}
    <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-3">
      Step 2.4: Connect to Azure SQL using SSMS
    </h3>

    <p className="text-gray-700 mb-4">
      Open <strong>SQL Server Management Studio (SSMS)</strong>.
    </p>

    <img
      src={asp016}
      alt="Connect to Azure SQL using SSMS"
     className="w-[450px] mx-auto rounded-xl border mb-8"
    />

    <p className="text-gray-700 mb-3">
      Copy the <strong>Server name</strong> from the Azure SQL Database
      Overview page.
    </p>

    <p className="text-gray-700 mb-4">
      If you forget the SQL Server username or need the connection details,
      click <strong>Show database connection strings</strong>.
    </p>

    <img
      src={asp015}
      alt="Azure SQL Database connection details"
      className="w-full max-w-4xl mx-auto rounded-xl border mb-6"
    />

    <p className="text-green-700 font-semibold mb-4">
      Successfully connected to Azure SQL.
    </p>

    <img
      src={asp017}
      alt="Successfully connected to Azure SQL using SSMS"
       className="w-[350px] mx-auto rounded-xl border mb-8"
    />


    {/* ==================== NEXT STEP ==================== */}

    <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-10 mb-5 pb-2 border-b">
      Step 3: Configure Entity Framework Core
    </h2>

    <p className="text-gray-600">
      In the next section, we will configure Entity Framework Core and
      connect the ASP.NET Core Web API to the Azure SQL Database.
    </p>

  </div>
</div>
    </div>
  )
}

export default Aspnet
