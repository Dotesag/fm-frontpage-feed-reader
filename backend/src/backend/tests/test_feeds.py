from pytest_mock import MockerFixture

from backend.routers.feeds import load_xml_from_url


def test_load_xml_from_url(mocker: MockerFixture):
    xml = b"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"></rss>
  """

    mock_get = mocker.patch("backend.routers.feeds.requests.get")
    mock_get.return_value.content = xml
    mock_get.return_value.is_redirect = False
    mocker.patch("backend.routers.feeds.is_feed_url_safe", return_value=True)

    result = load_xml_from_url("https://lenta.ru/rss")

    assert result == xml
    mock_get.assert_called_once()
