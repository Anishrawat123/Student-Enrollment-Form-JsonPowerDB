
$("#RollNumber").focus();
function validateAndGetFormData() {
    var RollNumberVar = $("#RollNumber").val();
    if (RollNumberVar === "") {
        alert("Roll Number is Required Value");
        $("#RollNumber").focus();
        return "";
    }
    var FullnameVar = $("#fullname").val();
    if (FullnameVar === "") {
        alert("Full Name is Required Value");
        $("#fullname").focus();
        return "";
    }
    var ClassVar = $("#class").val();
    if (ClassVar === "") {
        alert("Class is Required Value");
        $("#class").focus();
        return "";
    }
    var BirthDateVar = $("#BirthDate").val();
    if (BirthDateVar === "") {
        alert("Birth Date is Required Value");
        $("#BirthDate").focus();
        return "";
    }
    var AddressVar = $("#Address").val();
    if (AddressVar === "") {
        alert("Address is Required Value");
        $("#Address").focus();
        return "";
    }
    var jsonStrObj = {
        RollNumber: RollNumberVar,
        Fullname: FullnameVar,
        Class: ClassVar,
        BirthDate: BirthDateVar,
        Address: AddressVar
    };
    return JSON.stringify(jsonStrObj);
}
// This method is used to create PUT Json request.
function createPUTRequest(connToken, jsonObj, dbName, relName) {
    var putRequest = "{\n"
        + "\"token\" : \""
        + connToken
        + "\","
        + "\"dbName\": \""
        + dbName
        + "\",\n" + "\"cmd\" : \"PUT\",\n"
        + "\"rel\" : \""
        + relName + "\","
        + "\"jsonStr\": \n"
        + jsonObj
        + "\n"
        + "}";
    return putRequest;
}
function executeCommand(reqString, dbBaseUrl, apiEndPointUrl) {
    var url = dbBaseUrl + apiEndPointUrl;
    var jsonObj;
    $.post(url, reqString, function (result) {
        jsonObj = JSON.parse(result);
    }).fail(function (result) {
        var dataJsonObj = result.responseText;
        jsonObj = JSON.parse(dataJsonObj);
    });
    return jsonObj;
}
function ChangeEmployee() {
    $("#change").prop("disabled", true);
    jsonChg = validateAndGetFormData()
    var updateRequest = createUPDATERecordRequest(connToken, jsonChg, empDBName, empRelationName, localStorage.getItem("recno"));
    jQuery.ajaxSetup({ async: false });
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({ async: true });
    console.log(resJsonObj);
    resetForm();
    $("#empid").focus();
}
function resetForm() {
    $("#RollNumber").val("")
    $("#fullname").val("");
    $("#class").val("");
    $("#BirthDate").val("");
    $("#Address").val("");
    $("#EnrollmentDate").val("");
    $("#RollNumber").focus();
}
function saveEmployee() {
    var jsonStr = validateAndGetFormData();
    if (jsonStr === "") {
        return;
    }
    var putReqStr = createPUTRequest("90935159|-31949241347419781|90958617",
        jsonStr, "SCHOOL-DB", "STUDENT-TABLE");
    alert(putReqStr);
    jQuery.ajaxSetup({ async: false });
    var resultObj = executeCommand(putReqStr,
        "http://api.login2explore.com:5577", "/api/iml");
    alert(JSON.stringify(resultObj));
    jQuery.ajaxSetup({ async: true });
    resetForm();
}
